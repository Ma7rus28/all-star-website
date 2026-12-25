/**
 * Draws the project photos as a ribbon that sweeps around the viewer, then flies each card to its place
 * in the HTML grid. Everything follows one number, the scroll progress `p` (0 to 1), so scrolling back
 * plays it backwards. Rail shape and timing adapted from MotionSites' free "Vante" design; written in
 * plain WebGL so the site does not need a 3D library.
 */

const VERT = `attribute vec3 pos;attribute vec2 uv;uniform vec2 proj;varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(pos.x*proj.x,pos.y*proj.y,-pos.z*1.002-.2,-pos.z);}`

const FRAG = `#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform sampler2D map;uniform vec4 crop;uniform float ready,radius,flip;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(1.6,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(flip>.5)uv.x=1.-uv.x;
  vec3 c=mix(vec3(.075),texture2D(map,crop.xy+uv*crop.zw).rgb,ready);
  gl_FragColor=vec4(c*a,a);
}`

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const out = (t: number) => 1 - (1 - t) ** 3

type Vec = [number, number, number]

const ASPECT = 1.6
const NX = 28
const SAMPLES = 1200
/** Distance of the plane the finished grid sits on. */
const GRID_Z = 8
/** Half the horizontal view at distance 1. Fixed, so narrow screens never squash the ribbon. */
const TAN_X = 0.561
const START = 0.04
const END = 0.66
const FLIGHT = 0.16

/** The rail: a shallow arc close to the viewer, then long runs far behind it, evenly spaced by length. */
function buildRail(rise: number) {
  const raw: Vec[] = []
  const len = [0]
  for (let i = 0; i <= SAMPLES * 2; i++) {
    const t = i / (SAMPLES * 2)
    const ph = mix(-1.5, Math.PI * 2 + 1.35, t)
    const cs = Math.cos(ph)
    const u = 2 * t - 1
    const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs
    const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1)
    raw.push([edge * Math.sin(ph) * depth * TAN_X, 0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63 * rise, -depth])
    if (i) {
      const [a, b] = [raw[i - 1], raw[i]]
      len.push(len[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]))
    }
  }
  const total = len[len.length - 1]
  const points: Vec[] = []
  let j = 0
  for (let i = 0; i <= SAMPLES; i++) {
    const s = (i / SAMPLES) * total
    while (j < len.length - 2 && len[j + 1] < s) j++
    const k = clamp((s - len[j]) / (len[j + 1] - len[j] || 1))
    points.push([0, 1, 2].map((n) => mix(raw[j][n], raw[j + 1][n], k)) as Vec)
  }
  return { points, total }
}

export function startRibbon(track: HTMLElement, stage: HTMLElement): () => void {
  const canvas = stage.querySelector("canvas")!
  const words = [...stage.querySelectorAll<HTMLElement>(".ribbon-word")]
  const links = [...stage.querySelectorAll<HTMLElement>("[data-ribbon-card]")]
  const landing = links.map((l) => l.querySelector("img")!)
  // Passing photos lead the ribbon; the ones that land in the grid come last.
  const photos = [...stage.querySelectorAll<HTMLImageElement>("[data-ribbon-passing] img"), ...landing]
  const lead = photos.length - landing.length
  const giveUp = () => {
    delete track.dataset.live
    track.dataset.static = ""
  }

  const gl = canvas.getContext("webgl", { alpha: true, antialias: true })
  if (!gl || !gl.getExtension("OES_standard_derivatives")) {
    giveUp()
    return () => {}
  }

  const program = gl.createProgram()!
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    giveUp()
    return () => {}
  }
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const u = Object.fromEntries(
    ["proj", "crop", "ready", "radius", "flip"].map((n) => [n, gl.getUniformLocation(program, n)]),
  )

  // One strip of triangles, refilled for each card.
  const COUNT = (NX + 1) * 2
  const pos = new Float32Array(COUNT * 3)
  const uv = new Float32Array(COUNT * 2)
  for (let i = 0; i <= NX; i++) uv.set([i / NX, 0, i / NX, 1], i * 4)
  const attribute = (name: string, size: number, data: Float32Array, usage: number) => {
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, data, usage)
    const at = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(at)
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0)
  }
  attribute("uv", 2, uv, gl.STATIC_DRAW)
  attribute("pos", 3, pos, gl.DYNAMIC_DRAW) // stays bound for the updates below

  const textures = photos.map(() => {
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([19, 19, 19, 255]))
    return { texture, ready: false, crop: [0, 0, 1, 1] }
  })
  // The ribbon shows the same downloads as the grid.
  const upload = (i: number) => {
    const img = photos[i]
    if (!img.naturalWidth) return
    const t = textures[i]
    gl.bindTexture(gl.TEXTURE_2D, t.texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    const shape = img.naturalWidth / img.naturalHeight
    const w = Math.min(1, ASPECT / shape)
    const h = Math.min(1, shape / ASPECT)
    t.crop = [(1 - w) * Number(img.dataset.fx), (1 - h) * Number(img.dataset.fy), w, h]
    t.ready = true
    wake()
  }

  const rtl = getComputedStyle(stage).direction === "rtl" ? -1 : 1
  let W = 1
  let H = 1
  let tanY = 1
  let cardW = 2.1
  let rail = buildRail(1)
  let slots: { x: number; y: number; w: number; h: number; radius: number }[] = []

  const measure = () => {
    const box = stage.getBoundingClientRect()
    const portrait = box.width / box.height < 0.9
    W = box.width
    H = box.height
    tanY = (TAN_X * H) / W
    const dpr = Math.min(devicePixelRatio, 2)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    // On phones the cards are larger and the ribbon uses more of the height.
    cardW = portrait ? 3.4 : 2.1
    rail = buildRail(portrait ? 2.2 : 1)
    slots = landing.map((img) => {
      const r = img.parentElement!.getBoundingClientRect()
      const unit = (2 * GRID_Z * TAN_X) / W
      return {
        x: (r.left - box.left + r.width / 2 - W / 2) * unit,
        y: (H / 2 - (r.top - box.top + r.height / 2)) * unit,
        w: r.width * unit,
        h: r.height * unit,
        radius: parseFloat(getComputedStyle(img.parentElement!).borderRadius) / r.height,
      }
    })
    wake()
  }

  const railAt = (s: number): { p: Vec; t: Vec } => {
    const f = clamp(s / rail.total) * SAMPLES
    const i = Math.min(SAMPLES - 1, Math.floor(f))
    const a = rail.points[i]
    const b = rail.points[i + 1]
    const d: Vec = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    const l = Math.hypot(...d) || 1
    return { p: [a[0] + d[0] * (f - i), a[1] + d[1] * (f - i), a[2] + d[2] * (f - i)], t: [d[0] / l, d[1] / l, d[2] / l] }
  }

  const poseRibbon = (centre: number) => {
    const cardH = cardW / ASPECT
    for (let i = 0; i <= NX; i++) {
      const { p: c, t } = railAt(centre + (i / NX - 0.5) * cardW)
      // World up, made square to the direction of travel, keeps the card upright.
      const n = Math.sqrt(1 - t[1] * t[1]) || 1
      const up: Vec = [(-t[1] * t[0]) / n, n, (-t[1] * t[2]) / n]
      for (const side of [0, 1]) {
        const v = (0.5 - side) * cardH
        pos.set([(c[0] + up[0] * v) * rtl, c[1] + up[1] * v, c[2] + up[2] * v], (i * 2 + side) * 3)
      }
    }
  }

  const poseSlot = (i: number, q: number) => {
    const g = slots[i]
    const side = Math.abs(g.x) < g.w / 4 ? 0 : Math.sign(g.x)
    const above = i < slots.length / 2 ? 1 : -1
    const x0 = g.x + side * 2 * GRID_Z * TAN_X * 0.75 * (1 - q)
    const y0 = g.y + above * 2 * GRID_Z * tanY * (side ? 0.34 : 0.95) * (1 - q)
    const tilt = (1 - q) * 0.22 * (side || 0.5) * above
    const cs = Math.cos(tilt)
    const sn = Math.sin(tilt)
    for (let k = 0; k <= NX; k++) {
      const x = (k / NX - 0.5) * g.w
      const z = -GRID_Z - (1 - q) * 0.6 * Math.sin((k / NX) * Math.PI)
      for (const edge of [0, 1]) {
        const y = (0.5 - edge) * g.h
        pos.set([x0 + x * cs - y * sn, y0 + x * sn + y * cs, z], (k * 2 + edge) * 3)
      }
    }
  }

  const render = (p: number) => {
    const slide = mix(-46, 125, span(p, 0, 0.74)) * rtl
    words.forEach((w, i) => (w.style.transform = `translate3d(${(i ? -slide : slide).toFixed(2)}vw,0,0)`))

    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(u.proj, 1 / TAN_X, 1 / tanY)

    const step = cardW + 0.03
    const run = rail.total + photos.length * step
    const head = run * span(p, START, END)
    const leaves = rail.total - cardW
    const drawn: { depth: number; draw: () => void }[] = []
    photos.forEach((_, i) => {
      const s = head - i * step
      const { texture, ready, crop } = textures[i]
      const slot = i - lead
      const paint = (radius: number, flip: boolean) => {
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.uniform4f(u.crop, crop[0], crop[1], crop[2], crop[3])
        gl.uniform1f(u.ready, ready ? 1 : 0)
        gl.uniform1f(u.radius, radius)
        gl.uniform1f(u.flip, flip ? 1 : 0)
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, COUNT)
      }
      let landed = false
      if (s < leaves) {
        if (s > cardW) {
          const middle = railAt(s)
          // The strip is seen from behind where it runs right to left; turn the photo so text reads correctly.
          const a = railAt(s - 0.05).p
          const b = railAt(s + 0.05).p
          const flip = (b[0] / -b[2] - a[0] / -a[2]) * rtl < 0
          drawn.push({ depth: -middle.p[2], draw: () => (poseRibbon(s), paint(0.05, flip)) })
        }
      } else if (slot >= 0) {
        const from = mix(START, END, (leaves + i * step) / run)
        const q = out(span(p, from, from + FLIGHT))
        landed = q > 0.999
        if (q > 0.001) drawn.push({ depth: GRID_Z, draw: () => (poseSlot(slot, q), paint(slots[slot].radius, false)) })
      }
      if (slot >= 0) links[slot].toggleAttribute("data-landed", landed)
    })
    // Far cards first, so near ones cover them.
    drawn.sort((a, b) => b.depth - a.depth).forEach((d) => d.draw())
    stage.toggleAttribute("data-done", p > END + FLIGHT)
  }

  let frame = 0
  let near = false
  let p = -1
  let last = 0
  const loop = (now: number) => {
    frame = 0
    const target = clamp(-track.getBoundingClientRect().top / (track.offsetHeight - H))
    if (p < 0) p = target
    // Same easing at any screen refresh rate.
    p += (target - p) * (1 - 0.91 ** (clamp(now - last, 0, 100) / 16.7))
    last = now
    if (Math.abs(target - p) < 0.0002) p = target
    render(p)
    if (p !== target) wake()
  }
  function wake() {
    if (near && !frame) {
      if (performance.now() - last > 200) last = performance.now() - 16.7
      frame = requestAnimationFrame(loop)
    }
  }

  const io = new IntersectionObserver(([e]) => {
    near = e.isIntersecting
    wake()
  })
  const resize = new ResizeObserver(() => {
    // Turned to a short screen: globals.css has unpinned the stage and shows the plain grid.
    if (getComputedStyle(stage).position === "sticky") track.dataset.live = ""
    else delete track.dataset.live
    measure()
  })
  // Tabbing to a card that has not landed yet moves on to the finished grid.
  const onFocus = () => {
    if (track.dataset.live === undefined || stage.hasAttribute("data-done")) return
    const top = track.getBoundingClientRect().top + scrollY
    scrollTo({ top: top + track.offsetHeight - H, behavior: "instant" })
  }

  track.dataset.live = ""
  measure()
  const loaded = photos.map((img, i) => {
    const fn = () => upload(i)
    img.loading = "eager"
    img.addEventListener("load", fn)
    if (img.complete) fn()
    return fn
  })
  io.observe(track)
  resize.observe(stage)
  addEventListener("scroll", wake, { passive: true })
  stage.addEventListener("focusin", onFocus)
  canvas.addEventListener("webglcontextlost", giveUp)

  return () => {
    cancelAnimationFrame(frame)
    near = false
    io.disconnect()
    resize.disconnect()
    removeEventListener("scroll", wake)
    stage.removeEventListener("focusin", onFocus)
    canvas.removeEventListener("webglcontextlost", giveUp)
    photos.forEach((img, i) => img.removeEventListener("load", loaded[i]))
    links.forEach((l) => l.removeAttribute("data-landed"))
    textures.forEach((t) => gl.deleteTexture(t.texture))
    delete track.dataset.live
  }
}
