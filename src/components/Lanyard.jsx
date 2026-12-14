import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape()
  const hw = width / 2
  const hh = height / 2
  const r = Math.max(0, Math.min(radius, hw, hh))

  shape.moveTo(-hw + r, -hh)
  shape.lineTo(hw - r, -hh)
  if (r > 0) shape.quadraticCurveTo(hw, -hh, hw, -hh + r)
  shape.lineTo(hw, hh - r)
  if (r > 0) shape.quadraticCurveTo(hw, hh, hw - r, hh)
  shape.lineTo(-hw + r, hh)
  if (r > 0) shape.quadraticCurveTo(-hw, hh, -hw, hh - r)
  shape.lineTo(-hw, -hh + r)
  if (r > 0) shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh)

  return shape
}

function normalizeShapeUVs(geometry, width, height) {
  const pos = geometry.attributes.position
  const uvs = new Float32Array(pos.count * 2)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    uvs[i * 2] = (x + width / 2) / width
    uvs[i * 2 + 1] = (y + height / 2) / height
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
}

function createWeaveTexture(baseColor) {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = baseColor || '#111111'
  ctx.fillRect(0, 0, 64, 64)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)'
  for (let y = 0; y < 64; y += 4) {
    for (let x = (y % 8 === 0 ? 0 : 2); x < 64; x += 4) {
      ctx.fillRect(x, y, 2, 2)
    }
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)'
  for (let y = 2; y < 64; y += 4) {
    ctx.fillRect(0, y, 64, 1)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(1, 6)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function drawImageToCardCanvas(ctx, img, w, h, fit, bgColor) {
  ctx.fillStyle = bgColor || '#ffffff'
  ctx.fillRect(0, 0, w, h)

  const imgRatio = img.width / img.height
  const canvasRatio = w / h

  let drawW = w
  let drawH = h
  let offsetX = 0
  let offsetY = 0

  if (fit === 'contain') {
    if (imgRatio > canvasRatio) {
      drawW = w * 0.9
      drawH = drawW / imgRatio
    } else {
      drawH = h * 0.9
      drawW = drawH * imgRatio
    }
    offsetX = (w - drawW) / 2
    offsetY = (h - drawH) / 2
  } else {
    if (imgRatio > canvasRatio) {
      drawH = h
      drawW = h * imgRatio
      offsetX = (w - drawW) / 2
      offsetY = 0
    } else {
      drawW = w
      drawH = w / imgRatio
      offsetX = 0
      // Bias slightly toward top so portrait subjects remain cleanly framed
      offsetY = (h - drawH) * 0.16
    }
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH)

  // Subtle physical card perimeter hairline
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)'
  ctx.lineWidth = 4
  ctx.strokeRect(2, 2, w - 4, h - 4)
}

function createMonochromeBackCanvas(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#111111'
  ctx.fillRect(0, 0, w, h)

  // Subtle minimal hairline frame
  ctx.strokeStyle = '#292929'
  ctx.lineWidth = 3
  ctx.strokeRect(28, 28, w - 56, h - 56)

  // Minimal monochrome magnetic stripe detail
  ctx.fillStyle = '#1a1a1a'
  ctx.fillRect(28, Math.round(h * 0.14), w - 56, Math.round(h * 0.09))
  ctx.fillStyle = '#292929'
  ctx.fillRect(28, Math.round(h * 0.14), w - 56, 2)
  ctx.fillRect(28, Math.round(h * 0.23), w - 56, 2)

  return canvas
}

export default function Lanyard({
  frontImage,
  backImage,
  strapImage,
  imageFit = 'cover',
  cardColor = '#ffffff',
  orientation = 'portrait',
  finish = 'glossy',
  cornerRadius = 0.3,
  size = 0.6,
  anchor = 'center',
  strapLength = 0.5,
  strapColor = '#111111',
  strapWidth = 0.65,
  metal = 'silver',
  gravity = 1,
  damping = 0.5,
  elasticity = 0.5,
  breeze = 0.5,
  interactive = true,
  intro = true,
  className = '',
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let rafId = null
    let isVisible = true
    let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const width = Math.max(container.clientWidth, 1)
    const height = Math.max(container.clientHeight, 1)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50)
    camera.position.set(0, 0, 9.2)
    camera.lookAt(0, -0.05, 0)

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.touchAction = 'pan-y'
    container.appendChild(renderer.domElement)

    // Studio monochrome lighting to catch glossy card finish & silver clasp
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9)
    keyLight.position.set(3.5, 5.5, 6.5)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xf5f2ed, 0.8)
    fillLight.position.set(-4.5, 1.5, 4.5)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.1)
    rimLight.position.set(-2.5, 4.0, -4.5)
    scene.add(rimLight)

    // Calibrated dimensions
    const isLandscape = orientation === 'landscape'
    const baseW = isLandscape ? 4.25 : 3.0
    const baseH = isLandscape ? 3.0 : 4.25
    const cardW = baseW * size
    const cardH = baseH * size
    const cardD = 0.045 * (0.65 + size * 0.35)
    const clampedRadius = Math.min(cornerRadius * size, cardW * 0.25, cardH * 0.25)

    const metalHex =
      metal === 'gold' ? 0xd4af37 : metal === 'dark' ? 0x292929 : 0xd8dce0

    const metalMaterial = new THREE.MeshStandardMaterial({
      color: metalHex,
      metalness: 0.9,
      roughness: 0.22,
    })

    // Card group pivoted at its top clasp attachment point
    const cardGroup = new THREE.Group()
    scene.add(cardGroup)

    const cardOffsetGroup = new THREE.Group()
    // Offset downward so pivot is at the metal clasp ring above the card
    const claspHeight = 0.28 * (0.7 + size * 0.3)
    cardOffsetGroup.position.set(0, -(cardH / 2 + claspHeight * 0.65), 0)
    cardGroup.add(cardOffsetGroup)

    // Card core extruded body
    const cardShape = createRoundedRectShape(cardW, cardH, clampedRadius)
    const coreGeom = new THREE.ExtrudeGeometry(cardShape, {
      depth: cardD,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 3,
      curveSegments: 24,
    })
    coreGeom.translate(0, 0, -cardD / 2)

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(cardColor),
      roughness: finish === 'glossy' ? 0.25 : 0.72,
      metalness: 0.04,
      clearcoat: finish === 'glossy' ? 0.7 : 0,
    })
    const coreMesh = new THREE.Mesh(coreGeom, coreMat)
    cardOffsetGroup.add(coreMesh)

    // Front & back textured plates
    const texW = isLandscape ? 1024 : 768
    const texH = isLandscape ? 768 : 1024

    const frontCanvas = document.createElement('canvas')
    frontCanvas.width = texW
    frontCanvas.height = texH
    const frontCtx = frontCanvas.getContext('2d')
    frontCtx.fillStyle = cardColor
    frontCtx.fillRect(0, 0, texW, texH)

    const frontTex = new THREE.CanvasTexture(frontCanvas)
    frontTex.colorSpace = THREE.SRGBColorSpace
    frontTex.anisotropy = 8

    const backCanvas = createMonochromeBackCanvas(texW, texH)
    const backTex = new THREE.CanvasTexture(backCanvas)
    backTex.colorSpace = THREE.SRGBColorSpace
    backTex.anisotropy = 8

    if (frontImage) {
      const fImg = new Image()
      fImg.crossOrigin = 'anonymous'
      fImg.onload = () => {
        if (disposed) return
        drawImageToCardCanvas(frontCtx, fImg, texW, texH, imageFit, cardColor)
        frontTex.needsUpdate = true
      }
      fImg.src = frontImage
    }

    if (backImage) {
      const bImg = new Image()
      bImg.crossOrigin = 'anonymous'
      bImg.onload = () => {
        if (disposed) return
        const bCtx = backCanvas.getContext('2d')
        drawImageToCardCanvas(bCtx, bImg, texW, texH, imageFit, '#111111')
        backTex.needsUpdate = true
      }
      bImg.src = backImage
    }

    const plateShape = createRoundedRectShape(cardW - 0.01, cardH - 0.01, Math.max(0, clampedRadius - 0.005))
    const frontPlateGeom = new THREE.ShapeGeometry(plateShape, 24)
    normalizeShapeUVs(frontPlateGeom, cardW - 0.01, cardH - 0.01)

    const backPlateGeom = new THREE.ShapeGeometry(plateShape, 24)
    normalizeShapeUVs(backPlateGeom, cardW - 0.01, cardH - 0.01)

    const plateMaterialProps = {
      roughness: finish === 'glossy' ? 0.16 : 0.72,
      metalness: 0.03,
      clearcoat: finish === 'glossy' ? 0.92 : 0,
      clearcoatRoughness: finish === 'glossy' ? 0.12 : 0.65,
      reflectivity: finish === 'glossy' ? 0.85 : 0.2,
    }

    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTex,
      ...plateMaterialProps,
    })
    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTex,
      ...plateMaterialProps,
    })

    const frontMesh = new THREE.Mesh(frontPlateGeom, frontMat)
    frontMesh.position.z = cardD / 2 + 0.011
    cardOffsetGroup.add(frontMesh)

    const backMesh = new THREE.Mesh(backPlateGeom, backMat)
    backMesh.rotation.y = Math.PI
    backMesh.position.z = -(cardD / 2 + 0.011)
    cardOffsetGroup.add(backMesh)

    // Top slot cutout detail
    const slotGeom = new THREE.BoxGeometry(0.26 * size, 0.05 * size, cardD + 0.026)
    const slotMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 })
    const slotMesh = new THREE.Mesh(slotGeom, slotMat)
    slotMesh.position.set(0, cardH / 2 - 0.12 * size, 0)
    cardOffsetGroup.add(slotMesh)

    // Metal clip + D-ring + swivel clasp
    const clipGroup = new THREE.Group()
    clipGroup.position.set(0, cardH / 2 + claspHeight * 0.1, 0)
    cardOffsetGroup.add(clipGroup)

    const clipTabGeom = new THREE.BoxGeometry(0.16 * size, 0.24 * size, cardD + 0.06)
    const clipTab = new THREE.Mesh(clipTabGeom, metalMaterial)
    clipTab.position.set(0, -0.06 * size, 0)
    clipGroup.add(clipTab)

    const ringGeom = new THREE.TorusGeometry(0.085 * size, 0.018 * size, 12, 24)
    const ringMesh = new THREE.Mesh(ringGeom, metalMaterial)
    ringMesh.position.set(0, 0.11 * size, 0)
    clipGroup.add(ringMesh)

    const barrelGeom = new THREE.CylinderGeometry(0.042 * size, 0.052 * size, 0.16 * size, 16)
    const barrelMesh = new THREE.Mesh(barrelGeom, metalMaterial)
    barrelMesh.position.set(0, 0.24 * size, 0)
    clipGroup.add(barrelMesh)

    const strapBarWidth = Math.max(0.14, strapWidth * 0.34 * size)
    const loopBarGeom = new THREE.BoxGeometry(strapBarWidth + 0.04 * size, 0.045 * size, 0.05 * size)
    const loopBarMesh = new THREE.Mesh(loopBarGeom, metalMaterial)
    loopBarMesh.position.set(0, 0.33 * size, 0)
    clipGroup.add(loopBarMesh)

    // Flexible 3D lanyard strap mesh built from Verlet nodes
    const SEGMENTS = 8
    const NODE_COUNT = SEGMENTS + 1
    const anchorX = anchor === 'left' ? -0.9 : anchor === 'right' ? 0.9 : 0
    const anchorY = 2.68
    const restLength = Math.max(0.65, 0.7 + strapLength * 1.35)
    const segLen = restLength / SEGMENTS

    const nodes = []
    const prevNodes = []
    for (let i = 0; i < NODE_COUNT; i++) {
      const t = i / SEGMENTS
      const x = anchorX + (intro && !prefersReducedMotion ? -0.58 * t * t : 0)
      const y = anchorY - t * restLength
      const z = intro && !prefersReducedMotion ? 0.22 * Math.sin(t * Math.PI) : 0
      nodes.push(new THREE.Vector3(x, y, z))
      prevNodes.push(new THREE.Vector3(x, y, z))
    }

    const ribbonHalfW = strapBarWidth / 2
    const strapGeom = new THREE.BufferGeometry()
    const positions = new Float32Array(NODE_COUNT * 2 * 3)
    const uvs = new Float32Array(NODE_COUNT * 2 * 2)
    const indices = []

    for (let i = 0; i < NODE_COUNT; i++) {
      const v = i / SEGMENTS
      uvs[i * 4 + 0] = 0
      uvs[i * 4 + 1] = v
      uvs[i * 4 + 2] = 1
      uvs[i * 4 + 3] = v
      if (i < SEGMENTS) {
        const a = i * 2
        const b = a + 1
        const c = a + 2
        const d = a + 3
        indices.push(a, c, b, b, c, d)
      }
    }
    strapGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    strapGeom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
    strapGeom.setIndex(indices)

    let strapTexture = createWeaveTexture(strapColor)
    if (strapImage) {
      const sImg = new Image()
      sImg.crossOrigin = 'anonymous'
      sImg.onload = () => {
        if (disposed) return
        const customStrapTex = new THREE.Texture(sImg)
        customStrapTex.wrapS = THREE.RepeatWrapping
        customStrapTex.wrapT = THREE.RepeatWrapping
        customStrapTex.colorSpace = THREE.SRGBColorSpace
        customStrapTex.needsUpdate = true
        strapMat.map = customStrapTex
        strapMat.needsUpdate = true
      }
      sImg.src = strapImage
    }

    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTexture,
      color: strapImage ? 0xffffff : new THREE.Color(strapColor).multiplyScalar(1.35),
      roughness: 0.85,
      metalness: 0.05,
      side: THREE.DoubleSide,
    })

    const strapMesh = new THREE.Mesh(strapGeom, strapMat)
    strapMesh.frustumCulled = false
    scene.add(strapMesh)

    // Card angular dynamics
    let rotX = intro && !prefersReducedMotion ? 0.14 : 0
    let rotY = intro && !prefersReducedMotion ? -0.62 : 0
    let rotZ = intro && !prefersReducedMotion ? 0.22 : 0
    let velX = 0
    let velY = intro && !prefersReducedMotion ? 0.035 : 0
    let velZ = 0

    // Interaction state
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2()
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const dragTarget = new THREE.Vector3()
    const dragOffset = new THREE.Vector3()

    let isDragging = false
    let isHoveringCard = false
    let activePointerId = null
    let downX = 0
    let downY = 0
    let pointerMoved = false
    let lastDragX = 0
    let hoverLeanX = 0
    let hoverLeanY = 0

    const updatePointerNDC = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1
    }

    const hitTestCard = (clientX, clientY) => {
      updatePointerNDC(clientX, clientY)
      raycaster.setFromCamera(pointerNDC, camera)
      const hits = raycaster.intersectObjects([coreMesh, frontMesh, backMesh], false)
      return hits.length > 0 ? hits[0] : null
    }

    const onPointerDown = (e) => {
      if (!interactive) return
      const hit = hitTestCard(e.clientX, e.clientY)
      if (!hit) return

      isDragging = true
      activePointerId = e.pointerId
      downX = e.clientX
      downY = e.clientY
      lastDragX = e.clientX
      pointerMoved = false

      dragPlane.setFromNormalAndCoplanarPoint(
        new THREE.Vector3(0, 0, 1),
        nodes[NODE_COUNT - 1]
      )
      raycaster.ray.intersectPlane(dragPlane, dragTarget)
      dragOffset.copy(nodes[NODE_COUNT - 1]).sub(dragTarget)

      renderer.domElement.style.cursor = 'grabbing'
      renderer.domElement.style.touchAction = 'none'
      renderer.domElement.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e) => {
      if (!interactive) return

      if (isDragging && e.pointerId === activePointerId) {
        const distMoved = Math.hypot(e.clientX - downX, e.clientY - downY)
        if (distMoved > 6) pointerMoved = true

        updatePointerNDC(e.clientX, e.clientY)
        raycaster.setFromCamera(pointerNDC, camera)
        if (raycaster.ray.intersectPlane(dragPlane, dragTarget)) {
          dragTarget.add(dragOffset)
          // Clamp drag radius within visible bounds around anchor
          const toTarget = dragTarget.clone().sub(nodes[0])
          const maxPull = restLength * 1.45
          if (toTarget.length() > maxPull) {
            toTarget.setLength(maxPull)
            dragTarget.copy(nodes[0]).add(toTarget)
          }

          const endNode = nodes[NODE_COUNT - 1]
          endNode.lerp(dragTarget, 0.55)
          const dx = e.clientX - lastDragX
          velY += dx * 0.0045
          velZ -= dx * 0.0018
          lastDragX = e.clientX
        }
        return
      }

      if (e.pointerType === 'mouse') {
        const hit = hitTestCard(e.clientX, e.clientY)
        isHoveringCard = Boolean(hit)
        renderer.domElement.style.cursor = isHoveringCard ? 'grab' : 'default'
        if (isHoveringCard) {
          hoverLeanX = pointerNDC.x * 0.14
          hoverLeanY = pointerNDC.y * 0.08
        } else {
          hoverLeanX = 0
          hoverLeanY = 0
        }
      }
    }

    const onPointerUp = (e) => {
      if (!isDragging || e.pointerId !== activePointerId) return
      isDragging = false
      renderer.domElement.releasePointerCapture?.(e.pointerId)
      activePointerId = null
      renderer.domElement.style.cursor = isHoveringCard ? 'grab' : 'default'
      renderer.domElement.style.touchAction = 'pan-y'

      // Quick tap/click imparts a gentle spin so both faces can be inspected
      if (!pointerMoved) {
        velY += 0.24
        velZ += 0.04
      }
    }

    const onPointerLeave = () => {
      if (!isDragging) {
        isHoveringCard = false
        hoverLeanX = 0
        hoverLeanY = 0
        renderer.domElement.style.cursor = 'default'
      }
    }

    if (interactive) {
      renderer.domElement.addEventListener('pointerdown', onPointerDown)
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('pointerup', onPointerUp)
      window.addEventListener('pointercancel', onPointerUp)
      renderer.domElement.addEventListener('pointerleave', onPointerLeave)
    }

    const updateStrapGeometry = () => {
      const posAttr = strapGeom.attributes.position
      const twistDir = new THREE.Vector3()
      const right = new THREE.Vector3()

      for (let i = 0; i < NODE_COUNT; i++) {
        const t = i / SEGMENTS
        // Interpolate twist from flat top (0) to card's Y-rotation at bottom
        const twistAngle = rotY * Math.pow(t, 1.35)
        right.set(Math.cos(twistAngle), 0, -Math.sin(twistAngle))
        if (i < NODE_COUNT - 1) {
          twistDir.copy(nodes[i + 1]).sub(nodes[i]).normalize()
        } else {
          twistDir.copy(nodes[i]).sub(nodes[i - 1]).normalize()
        }
        // Keep width perpendicular in local plane
        const p = nodes[i]
        posAttr.setXYZ(
          i * 2,
          p.x - right.x * ribbonHalfW,
          p.y - right.y * ribbonHalfW,
          p.z - right.z * ribbonHalfW
        )
        posAttr.setXYZ(
          i * 2 + 1,
          p.x + right.x * ribbonHalfW,
          p.y + right.y * ribbonHalfW,
          p.z + right.z * ribbonHalfW
        )
      }
      posAttr.needsUpdate = true
      strapGeom.computeVertexNormals()
    }

    let elapsed = 0
    let lastTime = performance.now()
    const tempVel = new THREE.Vector3()

    const stepPhysics = (dt) => {
      elapsed += dt
      const clampedDt = Math.min(dt, 0.033)
      const verletDamping = Math.max(0.86, Math.min(0.992, 0.988 - damping * 0.03))
      const gravityStep = 0.011 * gravity * (clampedDt / 0.016)
      const breezeScale = prefersReducedMotion ? 0 : breeze

      const breezeX =
        breezeScale *
        (Math.sin(elapsed * 1.15) * 0.00055 + Math.cos(elapsed * 0.68) * 0.0003)
      const breezeZ =
        breezeScale *
        (Math.cos(elapsed * 0.95) * 0.00035)

      for (let i = 1; i < NODE_COUNT; i++) {
        if (isDragging && i === NODE_COUNT - 1) continue
        const curr = nodes[i]
        const prev = prevNodes[i]
        tempVel.copy(curr).sub(prev).multiplyScalar(verletDamping)
        prev.copy(curr)
        curr.add(tempVel)
        curr.y -= gravityStep
        curr.x += breezeX * (i / SEGMENTS)
        curr.z += breezeZ * (i / SEGMENTS)
      }

      // Pin top anchor
      nodes[0].set(anchorX, anchorY, 0)
      prevNodes[0].set(anchorX, anchorY, 0)

      // Constraint relaxation
      const stiffnessRatio = 0.65 + elasticity * 0.35
      const iterations = 7
      for (let iter = 0; iter < iterations; iter++) {
        for (let i = 0; i < SEGMENTS; i++) {
          const n1 = nodes[i]
          const n2 = nodes[i + 1]
          const diff = n2.clone().sub(n1)
          const dist = diff.length() || 0.0001
          const err = (dist - segLen) / dist

          if (i === 0) {
            if (!(isDragging && i + 1 === NODE_COUNT - 1)) {
              n2.sub(diff.multiplyScalar(err * stiffnessRatio))
            }
          } else if (isDragging && i + 1 === NODE_COUNT - 1) {
            n1.add(diff.multiplyScalar(err * stiffnessRatio))
          } else {
            const half = diff.multiplyScalar(err * 0.5 * stiffnessRatio)
            n1.add(half)
            n2.sub(half)
          }
        }
      }

      // Card pendulum & rotational spring coupling
      const bottom = nodes[NODE_COUNT - 1]
      const above = nodes[NODE_COUNT - 2]
      const segVecX = bottom.x - above.x
      const segVecY = bottom.y - above.y
      const segVecZ = bottom.z - above.z

      const targetTiltZ = Math.atan2(segVecX, -segVecY)
      const targetTiltX = Math.atan2(-segVecZ, -segVecY) * 0.7

      const springK = 0.075 + elasticity * 0.055
      const rotDamp = Math.max(0.84, Math.min(0.96, 0.95 - damping * 0.06))

      velZ += (targetTiltZ - rotZ) * springK
      velX += (targetTiltX + hoverLeanY - rotX) * springK

      const breezeTwist = breezeScale * Math.sin(elapsed * 0.85) * 0.0018
      velY += (hoverLeanX - rotY) * 0.032 + breezeTwist

      velX *= rotDamp
      velY *= rotDamp
      velZ *= rotDamp

      rotX += velX
      rotY += velY
      rotZ += velZ

      cardGroup.position.copy(bottom)
      cardGroup.rotation.set(rotX, rotY, rotZ)

      updateStrapGeometry()
    }

    // Initial geometry placement
    stepPhysics(0.016)

    const renderFrame = (now) => {
      if (disposed) return
      if (!isVisible || !isTabVisible) {
        rafId = null
        return
      }
      const dt = (now - lastTime) / 1000
      lastTime = now
      stepPhysics(dt)
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(renderFrame)
    }

    const startLoop = () => {
      if (disposed || rafId !== null || !isVisible || !isTabVisible) return
      lastTime = performance.now()
      rafId = requestAnimationFrame(renderFrame)
    }

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1)
        const h = Math.max(entry.contentRect.height, 1)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
        renderer.render(scene, camera)
      }
    })
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        isVisible = Boolean(entry?.isIntersecting)
        if (isVisible) startLoop()
        else stopLoop()
      },
      { rootMargin: '150px' }
    )
    intersectionObserver.observe(container)

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden
      if (isTabVisible) startLoop()
      else stopLoop()
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    renderer.render(scene, camera)
    startLoop()

    return () => {
      disposed = true
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)

      if (interactive) {
        renderer.domElement.removeEventListener('pointerdown', onPointerDown)
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('pointercancel', onPointerUp)
        renderer.domElement.removeEventListener('pointerleave', onPointerLeave)
      }

      coreGeom.dispose()
      coreMat.dispose()
      frontPlateGeom.dispose()
      frontMat.dispose()
      frontTex.dispose()
      backPlateGeom.dispose()
      backMat.dispose()
      backTex.dispose()
      slotGeom.dispose()
      slotMat.dispose()
      clipTabGeom.dispose()
      ringGeom.dispose()
      barrelGeom.dispose()
      loopBarGeom.dispose()
      metalMaterial.dispose()
      strapGeom.dispose()
      strapMat.dispose()
      strapTexture.dispose()
      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [
    frontImage,
    backImage,
    strapImage,
    imageFit,
    cardColor,
    orientation,
    finish,
    cornerRadius,
    size,
    anchor,
    strapLength,
    strapColor,
    strapWidth,
    metal,
    gravity,
    damping,
    elasticity,
    breeze,
    interactive,
    intro,
  ])

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D ID Lanyard Card"
      className={`relative w-full h-full select-none ${className}`}
    />
  )
}
