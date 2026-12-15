import React, { useEffect, useRef, useState } from 'react'

/**
 * Tuning defaults from Originkit Scribble Loop Nav, tuned slightly for compact
 * top-bar condensed display labels while preserving the exact continuous chain
 * geometry, Hermite arc-length tweens, pointer lean, and press squash.
 */
const ADVANCED_DEFAULTS = {
  hover: 50,
  rowY: 50,
  loopPadX: 112,
  loopHeight: 232,
  loopOffsetY: 0,
  startAngle: 240,
  sweep: 310,
  spiral: 4,
  leadIn: 108,
  curl: 68,
  topFlatten: 8,
  bottomBulge: 6,
  tilt: -2,
  seed: 7,
  detail: 140,
  connectorSag: 15,
  moveMs: 850,
  skipExtra: 30,
  drawMs: 650,
  demoFirstMs: 1400,
  demoEveryMs: 2400,
  demoHideMs: 900,
  leanPx: 6,
  pressSquash: 6,
  strokeOpacity: 100,
  glow: 0,
  textOpacity: 100,
}

const TAU = Math.PI * 2
const DEG = Math.PI / 180

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d)
const fix = (v) => v.toFixed(2)

function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function norm(x, y) {
  const l = Math.hypot(x, y) || 1
  return { x: x / l, y: y / l }
}

function quad(a, c, b, steps) {
  const out = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const u = 1 - t
    out.push({
      x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
      y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
    })
  }
  return out
}

function cubic(a, b, c, d, steps) {
  const out = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const u = 1 - t
    const w0 = u * u * u
    const w1 = 3 * u * u * t
    const w2 = 3 * u * t * t
    const w3 = t * t * t
    out.push({
      x: w0 * a.x + w1 * b.x + w2 * c.x + w3 * d.x,
      y: w0 * a.y + w1 * b.y + w2 * c.y + w3 * d.y,
    })
  }
  return out
}

/**
 * One continuous stroke: for each item a lead-in rising from inside the loop,
 * the loop drawn clockwise, and a short curl flicking right; between items a
 * smooth, nearly straight connector at text height running from one curl into
 * the next lead-in. Item i spans chain units [2i, 2i + 1].
 */
function buildChain(boxes, f, wob, adv) {
  const loops = []
  const loopPts = []
  const starts = []
  const startDirs = []
  const ends = []
  const endDirs = []
  const detail = Math.max(24, Math.round(adv.detail))

  boxes.forEach((b, i) => {
    const rnd = rng(Math.round(adv.seed) * 977 + i * 131 + 1)
    const p1 = rnd() * TAU
    const p2 = rnd() * TAU
    const tj = rnd() - 0.5
    const cx = b.x + b.w / 2
    const cy = b.y + b.h / 2 + (f * adv.loopOffsetY) / 100
    const rx = b.w / 2 + (f * adv.loopPadX) / 100
    const ry = (f * adv.loopHeight) / 200
    const th0 = adv.startAngle * DEG
    const th1 = th0 + Math.max(90, adv.sweep) * DEG
    const tiltR = (adv.tilt + tj * 4 * wob) * DEG
    const ct = Math.cos(tiltR)
    const st = Math.sin(tiltR)

    const at = (th, t) => {
      const r =
        1 +
        wob * (0.035 * Math.sin(2 * th + p1) + 0.022 * Math.sin(3 * th + p2)) +
        (adv.spiral / 100) * (t - 0.5)
      const s = Math.sin(th)
      const c = Math.cos(th)
      const dx = rx * r * c
      let dy = ry * r * s
      if (s < 0) dy *= 1 - (adv.topFlatten / 100) * -s
      if (s > 0 && c > 0) dy += ry * (adv.bottomBulge / 100) * 2.6 * s * c * c
      return { x: cx + dx * ct - dy * st, y: cy + dx * st + dy * ct }
    }

    const J = at(th0, 0)
    const J2 = at(th0 + 0.01, 0)
    const T0 = norm(J2.x - J.x, J2.y - J.y)
    const li = (f * adv.leadIn) / 100
    const L0 = { x: J.x - 0.6 * li, y: J.y + 0.8 * li }
    const C0 = { x: J.x - T0.x * li * 0.45, y: J.y - T0.y * li * 0.45 }
    const lead = quad(L0, C0, J, 12)

    const body = []
    for (let k = 1; k <= detail; k++) {
      const t = k / detail
      body.push(at(th0 + (th1 - th0) * t, t))
    }

    const E = at(th1, 1)
    const E0 = at(th1 - 0.01, 1)
    const T1 = norm(E.x - E0.x, E.y - E0.y)
    const cl = (f * adv.curl) / 100
    const C2 = { x: E.x + T1.x * cl * 0.45, y: E.y + T1.y * cl * 0.45 }
    const TE = { x: E.x + cl * 0.95, y: E.y - cl * 0.45 }
    const curl = quad(E, C2, TE, 10).slice(1)

    loops.push({ cx, cy, rx, ry })
    loopPts.push([...lead, ...body, ...curl])
    starts.push(L0)
    startDirs.push(norm(C0.x - L0.x, C0.y - L0.y))
    ends.push(TE)
    endDirs.push(norm(TE.x - C2.x, TE.y - C2.y))
  })

  const segs = []
  const sag = (f * adv.connectorSag) / 100
  for (let i = 0; i < boxes.length; i++) {
    segs.push(loopPts[i])
    if (i < boxes.length - 1) {
      const A = ends[i]
      const B = starts[i + 1]
      const D = Math.hypot(B.x - A.x, B.y - A.y)
      const c1 = {
        x: A.x + endDirs[i].x * D * 0.35,
        y: A.y + endDirs[i].y * D * 0.35 + sag,
      }
      const c2 = {
        x: B.x - startDirs[i + 1].x * D * 0.1,
        y: B.y - startDirs[i + 1].y * D * 0.1 + sag,
      }
      segs.push(cubic(A, c1, c2, B, 32))
    }
  }

  const all = []
  const startIdx = []
  for (const s of segs) {
    if (all.length === 0) {
      startIdx.push(0)
      all.push(...s)
    } else {
      startIdx.push(all.length - 1)
      for (let k = 1; k < s.length; k++) all.push(s[k])
    }
  }
  startIdx.push(all.length - 1)

  const xs = new Float32Array(all.length)
  const ys = new Float32Array(all.length)
  const cum = new Float32Array(all.length)
  for (let i = 0; i < all.length; i++) {
    xs[i] = all[i].x
    ys[i] = all[i].y
    cum[i] =
      i === 0 ? 0 : cum[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1])
  }
  const bounds = startIdx.map((k) => cum[k])
  return { xs, ys, cum, bounds, loops }
}

function search(cum, s) {
  let lo = 0
  let hi = cum.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (cum[mid] <= s) lo = mid
    else hi = mid - 1
  }
  return lo
}

function pointAt(ch, s) {
  const n = ch.cum.length
  const i = search(ch.cum, s)
  if (i >= n - 1) return { x: ch.xs[n - 1], y: ch.ys[n - 1] }
  const span = ch.cum[i + 1] - ch.cum[i] || 1
  const t = clamp((s - ch.cum[i]) / span, 0, 1)
  return {
    x: ch.xs[i] + (ch.xs[i + 1] - ch.xs[i]) * t,
    y: ch.ys[i] + (ch.ys[i + 1] - ch.ys[i]) * t,
  }
}

function uToS(ch, u) {
  const last = ch.bounds.length - 1
  const uu = clamp(u, 0, last)
  const m = Math.min(Math.floor(uu), last - 1)
  const fr = uu - m
  return ch.bounds[m] + fr * (ch.bounds[m + 1] - ch.bounds[m])
}

function sToU(ch, s) {
  const b = ch.bounds
  if (s <= b[0]) return 0
  for (let m = 0; m < b.length - 1; m++) {
    if (s < b[m + 1]) return m + (s - b[m]) / (b[m + 1] - b[m] || 1)
  }
  return b.length - 1
}

function tracePath(ch, a, b) {
  const total = ch.cum[ch.cum.length - 1]
  const lo = clamp(a, 0, total)
  const hi = clamp(b, 0, total)
  const p0 = pointAt(ch, lo)
  const p1 = pointAt(ch, hi)
  let d = `M${fix(p0.x)} ${fix(p0.y)}`
  let j = search(ch.cum, lo) + 1
  while (j < ch.cum.length && ch.cum[j] < hi) {
    const inside = j + 1 < ch.cum.length && ch.cum[j + 1] < hi
    const nx = inside ? ch.xs[j + 1] : p1.x
    const ny = inside ? ch.ys[j + 1] : p1.y
    d += `Q${fix(ch.xs[j])} ${fix(ch.ys[j])} ${fix((ch.xs[j] + nx) / 2)} ${fix((ch.ys[j] + ny) / 2)}`
    j++
  }
  return `${d}L${fix(p1.x)} ${fix(p1.y)}`
}

function makeEnd() {
  return { fromU: 0, toU: 0, t0: 0, dur: 0, v0: 0 }
}

function endS(ch, e, t) {
  const to = uToS(ch, e.toU)
  if (e.dur <= 0 || t >= e.t0 + e.dur) return to
  const from = uToS(ch, e.fromU)
  if (t <= e.t0) return from
  const s = (t - e.t0) / e.dur
  const s2 = s * s
  const s3 = s2 * s
  return (
    from * (2 * s3 - 3 * s2 + 1) +
    to * (-2 * s3 + 3 * s2) +
    e.v0 * e.dur * (s3 - 2 * s2 + s)
  )
}

/**
 * Scribble Loop Nav adapted for Manu Anand's React/Vite portfolio.
 * Renders real semantic <a> links inside the measured row while preserving the
 * continuous hand-drawn SVG loop, Hermite stroke transitions, pointer lean,
 * press squash, and keyboard focus tracking.
 */
export default function ScribbleLoopNav({
  items = [],
  active = 1,
  onSelect,
  strokeColor = '#FFFFFF',
  textColor = '#A3A3A3',
  activeTextColor = '#FFFFFF',
  labelClassName = 'font-sans font-medium tracking-[-0.01em]',
  size = 18,
  gap = 36,
  strokeWidth = 2.5,
  speed = 36,
  stretch = 35,
  wobble = 50,
  leave = 'return',
  demo = false,
  className = '',
}) {
  const rootRef = useRef(null)
  const pathRef = useRef(null)
  const rowRef = useRef(null)
  const labelRefs = useRef([])
  const focusedRef = useRef(-1)
  const hoveredRef = useRef(-1)
  const [highlightIdx, setHighlightIdx] = useState(active - 1)

  const propsRef = useRef({
    items,
    active,
    onSelect,
    strokeColor,
    textColor,
    size,
    gap,
    strokeWidth,
    speed,
    stretch,
    wobble,
    leave,
    demo,
  })

  useEffect(() => {
    propsRef.current = {
      items,
      active,
      onSelect,
      strokeColor,
      textColor,
      size,
      gap,
      strokeWidth,
      speed,
      stretch,
      wobble,
      leave,
      demo,
    }
  }, [
    items,
    active,
    onSelect,
    strokeColor,
    textColor,
    size,
    gap,
    strokeWidth,
    speed,
    stretch,
    wobble,
    leave,
    demo,
  ])

  useEffect(() => {
    const root = rootRef.current
    const path = pathRef.current
    const row = rowRef.current
    if (!root || !path || !row) return

    const mq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null

    const ptr = { x: 0, y: 0, inside: false, down: false }
    const updatePtr = (e) => {
      const rect = root.getBoundingClientRect()
      ptr.x = e.clientX - rect.left
      ptr.y = e.clientY - rect.top
      ptr.inside = true
    }
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      updatePtr(e)
    }
    const onLeave = () => {
      ptr.inside = false
      ptr.down = false
    }
    let hovered = -1
    let chosen = -1
    const onDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      updatePtr(e)
      ptr.down = true
      if (hovered >= 0) chosen = hovered
    }
    const onUp = () => {
      ptr.down = false
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerenter', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)

    let chain = null
    let sig = ''
    let clock = 0
    let last = -1
    let raf = 0
    let visible = true
    const head = makeEnd()
    const tail = makeEnd()
    let target = -1
    let hidden = false
    let wasIn = false
    let prevAct = -1
    let prevFocused = -1
    let curMove = 850
    let curDraw = 650
    let curSkip = 30
    let curStretch = 0.35
    let over = 0
    let press = 0
    let leanX = 0
    let leanY = 0
    let lastCursor = ''
    let drawnChain = null
    let drawnLo = -1
    let drawnHi = -1
    let drawnPose = ''
    let lastReportedHighlight = -1

    const setEnd = (e, u) => {
      e.fromU = u
      e.toU = u
      e.dur = 0
      e.v0 = 0
      e.t0 = clock
    }

    const aim = (e, u, dur, delay) => {
      if (!chain) return
      const ch = chain
      const cur = endS(ch, e, clock)
      const v = (cur - endS(ch, e, clock - 8)) / 8
      e.fromU = sToU(ch, cur)
      e.toU = u
      e.dur = Math.max(0, dur)
      e.v0 = e.dur > 0 ? v : 0
      e.t0 = clock + (Math.abs(v) > 0.001 ? 0 : delay)
      if (e.dur <= 0) e.fromU = u
    }

    const go = (k) => {
      if (!chain) return
      if (hidden) {
        setEnd(tail, 2 * k)
        setEnd(head, 2 * k)
        aim(head, 2 * k + 1, curDraw, 0)
        hidden = false
        target = k
        return
      }
      if (k === target) return
      const steps = Math.max(1, Math.abs(k - target))
      const D = curMove * (1 + (curSkip / 100) * (steps - 1))
      const lag = D * curStretch
      const curU = sToU(chain, endS(chain, tail, clock))
      if (2 * k > curU) {
        aim(head, 2 * k + 1, D, 0)
        aim(tail, 2 * k, D, lag)
      } else {
        aim(tail, 2 * k, D, 0)
        aim(head, 2 * k + 1, D, lag)
      }
      target = k
    }

    const hide = () => {
      if (hidden) return
      hidden = true
      aim(tail, head.toU, curDraw, 0)
    }

    const frame = (t) => {
      if (!visible) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(frame)
      const p = propsRef.current
      const a = ADVANCED_DEFAULTS
      const dt = last < 0 ? 0 : Math.min((t - last) / 1000, 1 / 20)
      last = t
      const spd = clamp(num(p.speed, 50), 0, 100) / 50
      clock += dt * 1000 * spd
      const reduce = !!(mq && mq.matches)
      const hk = reduce ? 0 : clamp(num(a.hover, 50), 0, 100) / 50

      const list = Array.isArray(p.items) ? p.items : []
      const n = list.length
      const boxes = []
      for (let i = 0; i < n; i++) {
        const el = labelRefs.current[i]
        if (!el) break
        boxes.push({
          x: row.offsetLeft + el.offsetLeft,
          y: row.offsetTop + el.offsetTop,
          w: el.offsetWidth,
          h: el.offsetHeight,
        })
      }
      if (boxes.length !== n || n === 0) return

      const f = Math.max(4, num(p.size, 18))
      const wob = clamp(num(p.wobble, 50), 0, 100) / 50
      const nextSig = JSON.stringify([
        boxes.map((b) => [
          Math.round(b.x * 2),
          Math.round(b.y * 2),
          Math.round(b.w * 2),
          Math.round(b.h * 2),
        ]),
        f,
        wob,
      ])
      if (nextSig !== sig) {
        chain = buildChain(boxes, f, wob, a)
        sig = nextSig
      }
      const ch = chain

      curMove = reduce ? 0 : Math.max(0, num(a.moveMs, 850))
      curDraw = reduce ? 0 : Math.max(0, num(a.drawMs, 650))
      curSkip = Math.max(0, num(a.skipExtra, 30))
      curStretch = clamp(num(p.stretch, 35), 0, 100) / 100

      const act = clamp(Math.round(num(p.active, 1)) - 1, 0, n - 1)
      if (target < 0 || target >= n) {
        target = act
        hidden = false
        setEnd(tail, 2 * act)
        setEnd(head, 2 * act + 1)
        prevAct = act
      }
      if (prevAct !== act) {
        prevAct = act
        if (!ptr.inside && focusedRef.current < 0) {
          chosen = -1
          go(act)
        }
      }

      // Keyboard focus tracking
      const foc = focusedRef.current
      if (foc !== prevFocused) {
        prevFocused = foc
        if (foc >= 0 && foc < n) {
          go(foc)
        } else if (!ptr.inside) {
          go(act)
        }
      }

      // Pointer hover detection across measured item hit areas
      hovered = -1
      if (ptr.inside) {
        const gp = Math.max(0, num(p.gap, 36))
        let best = Infinity
        ch.loops.forEach((L, i) => {
          if (Math.abs(ptr.y - L.cy) > L.ry * 1.45) return
          const dx = Math.abs(ptr.x - L.cx)
          if (dx <= L.rx + gp / 2 && dx < best) {
            best = dx
            hovered = i
          }
        })
      }

      if (hovered >= 0 && (hidden || hovered !== target)) {
        go(hovered)
      }
      hoveredRef.current = hovered
      const nextCursor = hovered >= 0 ? 'pointer' : 'default'
      if (nextCursor !== lastCursor) {
        root.style.cursor = nextCursor
        lastCursor = nextCursor
      }

      if (ptr.inside) {
        wasIn = true
      } else if (wasIn) {
        wasIn = false
        if (foc >= 0 && foc < n) {
          go(foc)
        } else if (p.leave === 'return') {
          go(chosen >= 0 ? clamp(chosen, 0, n - 1) : act)
        } else if (p.leave === 'hide') {
          hide()
        }
      }

      if (target !== lastReportedHighlight) {
        lastReportedHighlight = target
        setHighlightIdx(target)
      }

      // Pointer lean & press squash (disabled under prefers-reduced-motion)
      const kk = 1 - Math.exp(-dt * 8)
      over += ((ptr.inside ? 1 : 0) - over) * kk
      press += ((ptr.down ? 1 : 0) - press) * (1 - Math.exp(-dt * 14))
      const L = ch.loops[clamp(target, 0, n - 1)]
      const lp = Math.max(0, num(a.leanPx, 6)) * hk * over
      const tx = ptr.inside
        ? clamp((ptr.x - L.cx) / Math.max(1, L.rx * 2), -1, 1) * lp
        : 0
      const ty = ptr.inside
        ? clamp((ptr.y - L.cy) / Math.max(1, L.ry * 2), -1, 1) * lp * 0.6
        : 0
      leanX += (tx - leanX) * kk
      leanY += (ty - leanY) * kk
      const sq =
        press * (clamp(num(a.pressSquash, 6), 0, 100) / 100) * hk

      const sT = endS(ch, tail, clock)
      const sH = endS(ch, head, clock)
      const lo = Math.min(sT, sH)
      const hi = Math.max(sT, sH)
      if (ch !== drawnChain || lo !== drawnLo || hi !== drawnHi) {
        path.setAttribute(
          'd',
          hi - lo > 0.5 ? tracePath(ch, lo, hi) : ''
        )
        drawnChain = ch
        drawnLo = lo
        drawnHi = hi
      }
      const pose =
        sq > 0.0005
          ? `translate(${fix(leanX + L.cx)} ${fix(leanY + L.cy)}) scale(${(
              1 +
              sq * 0.5
            ).toFixed(4)} ${(1 - sq).toFixed(4)}) translate(${fix(-L.cx)} ${fix(
              -L.cy
            )})`
          : `translate(${fix(leanX)} ${fix(leanY)})`
      if (pose !== drawnPose) {
        path.setAttribute('transform', pose)
        drawnPose = pose
      }
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) {
        last = -1
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(root)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerenter', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [])

  const handleRootClick = (e) => {
    if (e.target instanceof Element && e.target.closest('a')) return
    const idx = hoveredRef.current
    if (idx >= 0 && items[idx]) {
      onSelect?.(e, items[idx], idx)
    }
  }

  return (
    <div
      ref={rootRef}
      onClick={handleRootClick}
      className={`relative inline-flex items-center h-full ${className}`}
      style={{ isolation: 'isolate' }}
    >
      {/* Semantic Navigation Links inside measured flex row */}
      <div
        ref={rowRef}
        style={{
          position: 'relative',
          top:
            ADVANCED_DEFAULTS.rowY !== 50
              ? `${ADVANCED_DEFAULTS.rowY - 50}%`
              : undefined,
          height: '100%',
          display: 'inline-flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap,
          whiteSpace: 'nowrap',
          userSelect: 'none',
        }}
      >
        {items.map((item, i) => {
          const isHighlighted = highlightIdx === i

          return (
            <a
              key={item.name}
              href={item.href}
              ref={(el) => {
                labelRefs.current[i] = el
              }}
              onFocus={() => {
                focusedRef.current = i
              }}
              onBlur={() => {
                if (focusedRef.current === i) focusedRef.current = -1
              }}
              onClick={(e) => {
                onSelect?.(e, item, i)
              }}
              aria-current={active - 1 === i ? 'page' : undefined}
              style={{
                fontSize: size,
                color: isHighlighted ? activeTextColor : textColor,
              }}
              className={`relative z-10 inline-flex items-center leading-none py-1 px-1.5 transition-colors duration-200 cursor-pointer rounded-full hover:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${labelClassName}`}
            >
              <span>{item.name}</span>
            </a>
          )
        })}
      </div>

      {/* Continuous Hand-Drawn SVG Stroke Layer */}
      <svg
        aria-hidden="true"
        focusable="false"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
          display: 'block',
          pointerEvents: 'none',
        }}
      >
        <path
          ref={pathRef}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            stroke: strokeColor,
            strokeWidth: Math.max(0.5, num(strokeWidth, 2.5)),
            strokeOpacity: 1,
            transition: 'stroke 250ms ease',
          }}
        />
      </svg>
    </div>
  )
}
