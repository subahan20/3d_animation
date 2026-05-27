import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { scroll } from '@animation/scrollManager'

export default function Canvas() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    const width = containerRef.current.clientWidth
    const height = containerRef.current.clientHeight

    // ==========================================
    // 🎨 HIGH-FIDELITY PROCEDURAL TEXTURES
    // ==========================================

    // 🪵 1. Bleached Oak Wood Texture
    const createWoodTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 1024
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#dcd0c0'
      ctx.fillRect(0, 0, 512, 1024)

      ctx.fillStyle = 'rgba(74, 55, 40, 0.05)'
      for (let i = 0; i < 400; i++) {
        const x = Math.random() * 512
        const w = 1 + Math.random() * 2
        ctx.fillRect(x, 0, w, 1024)
      }

      ctx.strokeStyle = 'rgba(64, 45, 30, 0.03)'
      ctx.lineWidth = 1
      for (let y = 0; y < 1024; y += 4) {
        ctx.beginPath()
        for (let x = 0; x < 512; x += 15) {
          const wave = Math.sin(y * 0.005 + x * 0.015) * 6 + Math.cos(x * 0.03) * 2
          if (x === 0) ctx.moveTo(x, y + wave)
          else ctx.lineTo(x, y + wave)
        }
        ctx.stroke()
      }
      return new THREE.CanvasTexture(canvas)
    }

    // 🪨 2. Warm Sedimentary Travertine Marble
    const createTravertineTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 1024
      canvas.height = 1024
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#eae0d2'
      ctx.fillRect(0, 0, 1024, 1024)

      for (let y = 0; y < 1024; y += 2) {
        const opacity = 0.02 + Math.random() * 0.06
        ctx.fillStyle = `rgba(74, 59, 45, ${opacity})`
        const h = 2 + Math.random() * 22
        ctx.fillRect(0, y, 1024, h)
        y += h
      }

      ctx.strokeStyle = 'rgba(60, 48, 36, 0.09)'
      ctx.lineWidth = 1.2
      for (let i = 0; i < 6; i++) {
        let x = Math.random() * 1024
        let y = 0
        ctx.beginPath()
        ctx.moveTo(x, y)
        while (y < 1024) {
          x += (Math.random() - 0.5) * 12 + 1
          y += Math.random() * 8 + 2
          ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      return new THREE.CanvasTexture(canvas)
    }

    // 🧶 3. Off-white Woven Bouclé Fabric
    const createBoucleTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 128
      canvas.height = 128
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#faf6f0'
      ctx.fillRect(0, 0, 128, 128)

      ctx.fillStyle = '#e5dbca'
      for (let x = 0; x < 128; x += 4) {
        for (let y = 0; y < 128; y += 4) {
          if ((x + y) % 8 === 0) {
            ctx.beginPath()
            ctx.arc(x + Math.random() * 1.5, y + Math.random() * 1.5, 0.8 + Math.random() * 1.2, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(6, 6)
      return texture
    }

    // 🟪 4. Monumental Calacatta Viola Marble (Dramatic Purple & Burgundy Veins)
    const createCalacattaViolaTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 1024
      canvas.height = 1024
      const ctx = canvas.getContext('2d')

      // Soft off-white marble backdrop
      ctx.fillStyle = '#f8f6f2'
      ctx.fillRect(0, 0, 1024, 1024)

      // Light grey organic dust clouding
      for (let i = 0; i < 15; i++) {
        const x = Math.random() * 1024
        const y = Math.random() * 1024
        const r = 120 + Math.random() * 180
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
        grad.addColorStop(0, 'rgba(210, 205, 196, 0.16)')
        grad.addColorStop(1, 'rgba(210, 205, 196, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Thick, bold, organic burgundy/viola veins
      ctx.strokeStyle = 'rgba(74, 28, 48, 0.82)'
      for (let i = 0; i < 7; i++) {
        let x = Math.random() * 1024
        let y = 0
        ctx.lineWidth = 4 + Math.random() * 8
        ctx.beginPath()
        ctx.moveTo(x, y)
        while (y < 1024) {
          x += (Math.random() - 0.5) * 35 + (Math.sin(y * 0.015) * 8)
          y += Math.random() * 25 + 10
          ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      // Fine, dark rust/chocolate veins intersecting
      ctx.strokeStyle = 'rgba(54, 38, 30, 0.72)'
      ctx.lineWidth = 1.0
      for (let i = 0; i < 5; i++) {
        let x = Math.random() * 1024
        let y = 0
        ctx.beginPath()
        ctx.moveTo(x, y)
        while (y < 1024) {
          x += (Math.random() - 0.5) * 22
          y += Math.random() * 15 + 5
          ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      return texture
    }

    // Instantiation
    const woodTexture = createWoodTexture()
    const travertineTexture = createTravertineTexture()
    const boucleTexture = createBoucleTexture()
    const violaTexture = createCalacattaViolaTexture()

    // ==========================================
    // 🌐 3D ENVIRONMENT CREATION (Extended Corridor)
    // ==========================================
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf6f1e8) 
    scene.fog = new THREE.FogExp2(0xf6f1e8, 0.018) // soft fog along the corridor

    // Camera (Narrow telephoto to avoid wide-angle slanted lines)
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100)
    camera.position.set(0, 1.4, 5.8)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    containerRef.current.appendChild(renderer.domElement)

    // ==========================================
    // 💡 LIGHTING SYSTEM (Unified Daylight & Directional Shadows)
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xfaf6f0, 0.42)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 0.45)
    hemiLight.position.set(0, 8, 0)
    scene.add(hemiLight)

    const dirLight = new THREE.DirectionalLight(0xfffcf7, 0.55)
    dirLight.position.set(6, 8, 3)
    dirLight.castShadow = true
    dirLight.shadow.bias = -0.0001
    dirLight.shadow.mapSize.width = 1024
    dirLight.shadow.mapSize.height = 1024
    scene.add(dirLight)

    // ==========================================
    // 🗂️ MATERIALS DEFINITION
    // ==========================================
    const travertineMat = new THREE.MeshStandardMaterial({
      map: travertineTexture,
      roughness: 0.45,
      metalness: 0.02,
      bumpMap: travertineTexture,
      bumpScale: 0.015
    })

    const woodPanelMat = new THREE.MeshStandardMaterial({
      map: woodTexture,
      roughness: 0.82,
      metalness: 0.02
    })

    const violaMat = new THREE.MeshStandardMaterial({
      map: violaTexture,
      roughness: 0.25,
      metalness: 0.05,
      bumpMap: violaTexture,
      bumpScale: 0.008
    })

    const darkWalnutMat = new THREE.MeshStandardMaterial({
      color: 0x4a3728,
      roughness: 0.7,
      metalness: 0.02
    })

    const boucleMat = new THREE.MeshStandardMaterial({
      map: boucleTexture,
      roughness: 0.9,
      metalness: 0.02
    })

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc9a96e,
      roughness: 0.22,
      metalness: 0.85
    })

    // ==========================================
    // 🪵 SCENE STRUCTURAL CONSTRAINTS (Z-axis Corridor)
    // ==========================================

    // Extended Floor (Spans Z = 10 down to -35)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 65), travertineMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0, -12)
    floor.receiveShadow = true
    scene.add(floor)

    // Extended Ceiling
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(40, 65), new THREE.MeshStandardMaterial({ color: 0xece5da, roughness: 0.9 }))
    ceiling.rotation.x = Math.PI / 2
    ceiling.position.set(0, 4.5, -12)
    scene.add(ceiling)

    // ==========================================
    // 🚪 ROOM 01: THE LOBBY (Z = 5.0 to -2.0)
    // ==========================================
    const lobbyGroup = new THREE.Group()

    // Vertical Wood Wall Panels on back wall
    const panelsGroup = new THREE.Group()
    const panelGeo = new THREE.BoxGeometry(0.88, 4.5, 0.12)
    for (let x = -8; x <= 8; x++) {
      const panel = new THREE.Mesh(panelGeo, woodPanelMat)
      panel.position.set(x * 1.0, 2.25, -3.0)
      panel.castShadow = true
      panel.receiveShadow = true
      panelsGroup.add(panel)
    }
    lobbyGroup.add(panelsGroup)

    // Dark trim
    const darkTrim = new THREE.Mesh(new THREE.BoxGeometry(20, 0.82, 0.1), darkWalnutMat)
    darkTrim.position.set(0, 0.41, -2.94)
    darkTrim.castShadow = true
    lobbyGroup.add(darkTrim)

    // Travertine Desk
    const counter = new THREE.Mesh(new THREE.BoxGeometry(8, 0.76, 1.3), travertineMat)
    counter.position.set(-0.8, 0.38, -1.2)
    counter.castShadow = true
    counter.receiveShadow = true
    lobbyGroup.add(counter)

    // Stools
    const seatGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 24)
    for (let x = -3; x <= 1.5; x += 1.5) {
      const stool = new THREE.Group()
      stool.position.set(x, 0, -2.1)

      const seat = new THREE.Mesh(seatGeo, boucleMat)
      seat.position.y = 0.61
      seat.castShadow = true
      stool.add(seat)

      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.6, 8), brassMat)
        leg.position.set(Math.cos(angle) * 0.13, 0.3, Math.sin(angle) * 0.13)
        leg.rotation.z = -Math.cos(angle) * 0.08
        leg.rotation.x = Math.sin(angle) * 0.08
        leg.castShadow = true
        stool.add(leg)
      }
      lobbyGroup.add(stool)
    }

    // Left Ring Wall Art
    const wallArt = new THREE.Group()
    wallArt.position.set(-4.5, 1.8, -2.9)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfaf8f5, side: THREE.DoubleSide })
    const outerDisc = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.28, 32), ringMat)
    const innerDisc = new THREE.Mesh(new THREE.RingGeometry(0.04, 0.1, 32), ringMat)
    wallArt.add(outerDisc)
    wallArt.add(innerDisc)
    lobbyGroup.add(wallArt)

    scene.add(lobbyGroup)

    // Lobby Spotlights
    for (let i = -3; i <= 3; i++) {
      const x = i * 2.2
      const spotLight = new THREE.SpotLight(0xffebd6, 3.2, 8, Math.PI / 4, 0.8, 1.2)
      spotLight.position.set(x, 4.4, -2.65)
      spotLight.target.position.set(x, 0, -3.0)
      spotLight.castShadow = true
      scene.add(spotLight)
      scene.add(spotLight.target)
    }

    // ==========================================
    // 🚪 ROOM 02: CALACATTA FIREPLACE & VANITY (Z = -2.0 to -10.0)
    // ==========================================
    const room2Group = new THREE.Group()
    room2Group.position.set(0, 0, -8.0)

    // Side plaster walls
    const leftWallR2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.5, 8.0), new THREE.MeshStandardMaterial({ color: 0xeae2d5, roughness: 0.9 }))
    leftWallR2.position.set(-4.0, 2.25, 0)
    leftWallR2.receiveShadow = true
    room2Group.add(leftWallR2)

    const rightWallR2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.5, 8.0), new THREE.MeshStandardMaterial({ color: 0xeae2d5, roughness: 0.9 }))
    rightWallR2.position.set(4.0, 2.25, 0)
    rightWallR2.receiveShadow = true
    room2Group.add(rightWallR2)

    // 1. Monolithic Calacatta Viola Fireplace Block (Left)
    const fireplace = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.6, 0.4), violaMat)
    fireplace.position.set(-2.8, 1.3, 0)
    fireplace.castShadow = true
    fireplace.receiveShadow = true
    room2Group.add(fireplace)

    // Fireplace inner glow
    const fireSpot = new THREE.PointLight(0xffaa44, 2.5, 3.0)
    fireSpot.position.set(-2.8, 0.3, 0.3)
    room2Group.add(fireSpot)

    // 2. Curved Gold Wall under 4 spotlights (Right)
    const goldWall = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.0, 3.5), brassMat)
    goldWall.position.set(3.9, 2.0, 0.5)
    goldWall.castShadow = true
    room2Group.add(goldWall)

    // Selection buttons "O O O O" on gold wall
    for (let i = 0; i < 4; i++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.9 }))
      btn.position.set(3.82, 1.8, -0.6 + i * 0.4)
      room2Group.add(btn)
    }

    // 3. Double Washbasin Vanity (Right)
    const vanityCounter = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.72, 2.2), travertineMat)
    vanityCounter.position.set(3.4, 0.36, -2.2)
    vanityCounter.castShadow = true
    vanityCounter.receiveShadow = true
    room2Group.add(vanityCounter)

    // Two circular washbasins
    const basinGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.08, 24)
    const basinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 })
    const basin1 = new THREE.Mesh(basinGeo, basinMat)
    basin1.position.set(3.4, 0.76, -1.6)
    basin1.castShadow = true
    room2Group.add(basin1)

    const basin2 = new THREE.Mesh(basinGeo, basinMat)
    basin2.position.set(3.4, 0.76, -2.8)
    basin2.castShadow = true
    room2Group.add(basin2)

    // Two circular wall mirrors
    const mirrorRingGeo = new THREE.RingGeometry(0.32, 0.34, 32)
    const mirrorMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.1, metalness: 0.9 })
    
    const mirror1 = new THREE.Mesh(mirrorRingGeo, mirrorMat)
    mirror1.rotation.y = -Math.PI / 2
    mirror1.position.set(3.9, 1.8, -1.6)
    room2Group.add(mirror1)

    const mirror2 = new THREE.Mesh(mirrorRingGeo, mirrorMat)
    mirror2.rotation.y = -Math.PI / 2
    mirror2.position.set(3.9, 1.8, -2.8)
    room2Group.add(mirror2)

    // Floor-to-ceiling vertical brass division pipes
    for (let z = -0.5; z <= 2.5; z += 0.85) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4.5, 8), brassMat)
      pipe.position.set(2.8, 2.25, z)
      pipe.castShadow = true
      room2Group.add(pipe)
    }

    scene.add(room2Group)

    // Room 2 Spotlight highlights
    const r2Spot = new THREE.SpotLight(0xfff6e5, 3.8, 7, Math.PI / 4, 0.6, 1.0)
    r2Spot.position.set(-2.8, 4.2, -8.0)
    r2Spot.target.position.set(-2.8, 0, -8.0)
    scene.add(r2Spot)
    scene.add(r2Spot.target)

    const r2SpotGold = new THREE.SpotLight(0xfff6e5, 3.0, 7, Math.PI / 4, 0.6, 1.0)
    r2SpotGold.position.set(3.2, 4.2, -7.5)
    r2SpotGold.target.position.set(3.9, 1.8, -7.5)
    scene.add(r2SpotGold)
    scene.add(r2SpotGold.target)

    // ==========================================
    // 🚪 ROOM 03: CONCRETE ALCOVES & SCREENS (Z = -10.0 to -18.0)
    // ==========================================
    const room3Group = new THREE.Group()
    room3Group.position.set(0, 0, -16.0)

    // Left screen wall (walnut wooden slats divider)
    for (let z = -3.5; z <= 3.5; z += 0.4) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.5, 0.12), darkWalnutMat)
      slat.position.set(-3.9, 2.25, z)
      slat.castShadow = true
      room3Group.add(slat)
    }

    // Right: White textured wall with 4 circular hollowed-out alcoves
    const alcoveWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.5, 8.0), new THREE.MeshStandardMaterial({ color: 0xf2ede4, roughness: 0.95 }))
    alcoveWall.position.set(3.9, 2.25, 0)
    alcoveWall.receiveShadow = true
    room3Group.add(alcoveWall)

    // 4 Hollowed-out circular alcoves represented as inset black voids
    const alcoveGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.05, 32)
    const alcoveMat = new THREE.MeshBasicMaterial({ color: 0x111111 })
    for (let i = 0; i < 4; i++) {
      const alcove = new THREE.Mesh(alcoveGeo, alcoveMat)
      alcove.rotation.z = Math.PI / 2
      alcove.position.set(3.86, 1.8, -2.4 + i * 1.6)
      room3Group.add(alcove)
    }

    // Low travertine bench below alcoves
    const r3Bench = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.28, 6.4), travertineMat)
    r3Bench.position.set(3.4, 0.14, 0)
    r3Bench.castShadow = true
    r3Bench.receiveShadow = true
    room3Group.add(r3Bench)

    scene.add(room3Group)

    // Room 3 spotlight
    const r3Spot = new THREE.SpotLight(0xfff6e5, 3.2, 8, Math.PI / 3, 0.8, 1.0)
    r3Spot.position.set(3.0, 4.2, -16.0)
    r3Spot.target.position.set(3.9, 1.8, -16.0)
    scene.add(r3Spot)
    scene.add(r3Spot.target)

    // ==========================================
    // 🚪 ROOM 04: SYMMETRICAL EXIT PORTAL (Z = -18.0 to -26.0)
    // ==========================================
    const room4Group = new THREE.Group()
    room4Group.position.set(0, 0, -24.0)

    // Soaring grand double-height portal archway door framed by thick Calacatta Viola trim
    const archLeft = new THREE.Mesh(new THREE.BoxGeometry(0.38, 4.5, 0.5), violaMat)
    archLeft.position.set(-1.3, 2.25, 0)
    archLeft.castShadow = true
    room4Group.add(archLeft)

    const archRight = new THREE.Mesh(new THREE.BoxGeometry(0.38, 4.5, 0.5), violaMat)
    archRight.position.set(1.3, 2.25, 0)
    archRight.castShadow = true
    room4Group.add(archRight)

    const archTop = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.45, 0.5), violaMat)
    archTop.position.set(0, 4.25, 0)
    archTop.castShadow = true
    room4Group.add(archTop)

    // Back plaster wall (closes the corridor view elegantly)
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshStandardMaterial({ color: 0xeae2d5, roughness: 0.9 }))
    backWall.position.set(0, 2.25, -2.5)
    backWall.receiveShadow = true
    room4Group.add(backWall)

    // Face Portrait Canvas Art centered inside doorway at the end of corridor
    const faceArtCanvas = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.6),
      new THREE.MeshStandardMaterial({
        color: 0x4a3728, // rich dark portrait silhouette base
        roughness: 0.8
      })
    )
    faceArtCanvas.position.set(0, 1.6, -2.4)
    faceArtCanvas.castShadow = true
    room4Group.add(faceArtCanvas)

    // Gold frame around canvas
    const canvasFrame = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.7, 0.04), brassMat)
    canvasFrame.position.set(0, 1.6, -2.44)
    room4Group.add(canvasFrame)

    scene.add(room4Group)

    // Symmetrical portal lighting: two floor-level warm uplights casting light cones up the side walls
    const uplightLeft = new THREE.SpotLight(0xffaa44, 4.5, 6, Math.PI / 6, 0.4, 1.0)
    uplightLeft.position.set(-1.8, 0.05, -24.0)
    uplightLeft.target.position.set(-1.8, 4.0, -24.0)
    scene.add(uplightLeft)
    scene.add(uplightLeft.target)

    const uplightRight = new THREE.SpotLight(0xffaa44, 4.5, 6, Math.PI / 6, 0.4, 1.0)
    uplightRight.position.set(1.8, 0.05, -24.0)
    uplightRight.target.position.set(1.8, 4.0, -24.0)
    scene.add(uplightRight)
    scene.add(uplightRight.target)

    // Dynamic spotlight on the artwork canvas
    const artSpot = new THREE.SpotLight(0xffffff, 5.0, 8, Math.PI / 6, 0.5, 1.0)
    artSpot.position.set(0, 4.2, -22.5)
    artSpot.target.position.set(0, 1.6, -26.4)
    scene.add(artSpot)
    scene.add(artSpot.target)

    // ==========================================
    // 🌟 FLOATING DUST MOTES
    // ==========================================
    const motesCount = 120
    const motesGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(motesCount * 3)
    const driftSpeeds = []

    for (let i = 0; i < motesCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 12
      positions[i + 1] = Math.random() * 4.5
      positions[i + 2] = (Math.random() - 0.5) * 26 - 4.0
      driftSpeeds.push({
        y: 0.001 + Math.random() * 0.0015,
        x: (Math.random() - 0.5) * 0.0006,
        z: (Math.random() - 0.5) * 0.0006
      })
    }

    motesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const motesMat = new THREE.PointsMaterial({
      color: 0xd9c5b2,
      size: 0.03,
      transparent: true,
      opacity: 0.45
    })

    const dustMotes = new THREE.Points(motesGeo, motesMat)
    scene.add(dustMotes)

    // ==========================================
    // 🎥 SEAMLESS CONTINUOUS 3D CAMERA PATH INTERPOLATION
    // ==========================================
    const getCinematicFrame = (t) => {
      const progress = Math.max(0, Math.min(1, t))

      // Continuous linear travel down the 3D corridor (Z goes from 4.8 to -26.0)
      const z = 4.8 - (progress * 30.8)
      
      let x = 2.5
      let y = 1.35
      
      let targetX = -1.6
      let targetY = 1.12
      let targetZ = z - 2.2 // Look slightly forward down the path to establish depth perspective

      if (progress < 0.25) {
        // Room 1: Lobby Sweeping Shot
        const factor = progress / 0.25
        x = THREE.MathUtils.lerp(2.2, 2.6, factor)
        y = 1.32
        targetX = THREE.MathUtils.lerp(-1.0, -1.8, factor)
      } else if (progress < 0.55) {
        // Room 2: Fireplace Depth Glide
        const factor = (progress - 0.25) / 0.30
        x = THREE.MathUtils.lerp(2.6, 2.0, factor) // Shift slightly closer to view marble veins
        y = 1.35
        targetX = THREE.MathUtils.lerp(-1.8, -1.4, factor)
      } else if (progress < 0.80) {
        // Room 3: Slat Dividers & Washbasin Orbit
        const factor = (progress - 0.55) / 0.25
        x = THREE.MathUtils.lerp(2.0, 2.5, factor) // Shift out to see concrete alcoves
        y = 1.35
        targetX = THREE.MathUtils.lerp(-1.4, -1.8, factor)
      } else {
        // Room 4: Grand Symmetrical Portal Entrance
        const factor = (progress - 0.80) / 0.20
        x = THREE.MathUtils.lerp(2.5, 0.0, factor) // Swing smoothly into the center axis!
        y = THREE.MathUtils.lerp(1.35, 1.45, factor)
        targetX = THREE.MathUtils.lerp(-1.8, 0.0, factor) // Center focus straight ahead
        targetZ = THREE.MathUtils.lerp(z - 2.2, -29.0, factor)
      }

      return { x, y, z, targetX, targetY, targetZ }
    }

    const currentFocus = new THREE.Vector3(0, 1.08, -2.0)

    // ==========================================
    // 🌀 ANIMATION TICK LOOP
    // ==========================================
    let animationId
    const clock = new THREE.Clock()

    const animate = () => {
      animationId = requestAnimationFrame(animate)

      const elapsed = clock.getElapsedTime()

      wallArt.rotation.z = Math.sin(elapsed * 0.4) * 0.15

      const pos = dustMotes.geometry.attributes.position.array
      for (let i = 0; i < motesCount; i++) {
        const idx = i * 3
        pos[idx + 1] -= driftSpeeds[i].y
        if (pos[idx + 1] < 0) pos[idx + 1] = 4.5
        pos[idx] += Math.sin(elapsed + i) * 0.0004
        pos[idx + 2] += Math.cos(elapsed + i) * 0.0004
      }
      dustMotes.geometry.attributes.position.needsUpdate = true

      // Get frame based on smooth scroll progress
      const frame = getCinematicFrame(scroll.smooth)
      camera.position.x = frame.x
      camera.position.y = frame.y
      camera.position.z = frame.z

      currentFocus.x = THREE.MathUtils.lerp(currentFocus.x, frame.targetX, 0.08)
      currentFocus.y = THREE.MathUtils.lerp(currentFocus.y, frame.targetY, 0.08)
      currentFocus.z = THREE.MathUtils.lerp(currentFocus.z, frame.targetZ, 0.08)
      camera.lookAt(currentFocus)

      renderer.render(scene, camera)
    }
    animate()

    // Resizing
    const handleResize = () => {
      if (!containerRef.current) return
      const w = containerRef.current.clientWidth
      const h = containerRef.current.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement)
      }
      
      // Disposal
      floor.geometry.dispose()
      ceiling.geometry.dispose()
      panelGeo.dispose()
      
      woodTexture.dispose()
      travertineTexture.dispose()
      boucleTexture.dispose()
      violaTexture.dispose()
      
      woodPanelMat.dispose()
      darkWalnutMat.dispose()
      travertineMat.dispose()
      boucleMat.dispose()
      brassMat.dispose()
      violaMat.dispose()
      seatGeo.dispose()
      outerDisc.geometry.dispose()
      innerDisc.geometry.dispose()
      ringMat.dispose()
      motesGeo.dispose()
      motesMat.dispose()

      leftWallR2.geometry.dispose()
      rightWallR2.geometry.dispose()
      leftWallR2.material.dispose()
      rightWallR2.material.dispose()
      fireplace.geometry.dispose()
      vanityCounter.geometry.dispose()
      basinGeo.dispose()
      basinMat.dispose()
      mirrorRingGeo.dispose()
      mirrorMat.dispose()
      alcoveWall.geometry.dispose()
      alcoveWall.material.dispose()
      alcoveGeo.dispose()
      alcoveMat.dispose()
      r3Bench.geometry.dispose()
      archLeft.geometry.dispose()
      archRight.geometry.dispose()
      archTop.geometry.dispose()
      backWall.geometry.dispose()
      backWall.material.dispose()
      faceArtCanvas.geometry.dispose()
      faceArtCanvas.material.dispose()
      canvasFrame.geometry.dispose()

      renderer.dispose()
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className="canvas-container" 
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 0 
      }}
    />
  )
}
