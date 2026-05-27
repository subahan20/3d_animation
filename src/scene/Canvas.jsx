import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { scroll } from '@animation/scrollManager'

export default function Canvas() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    let lobbyPainting, lobbyPaintingFrame, counterTopGeo, counterBaseGeo, foyerRugGeo, stoolSeatGeo, stoolLegGeo, seat2Geo, foyerChairBackGeo, pedestalBaseGeo, pedestalTopGeo, plinth1Geo, plinth2Geo, plinthTrayGeo, peachBoucleMat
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
      ctx.fillStyle = '#b8996a'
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
      canvas.width = 256
      canvas.height = 256
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#faf6f0'
      ctx.fillRect(0, 0, 256, 256)

      ctx.fillStyle = '#e4dac9'
      for (let x = 0; x < 256; x += 4) {
        for (let y = 0; y < 256; y += 4) {
          if ((x + y) % 6 === 0) {
            ctx.beginPath()
            ctx.arc(x + Math.random() * 1.5, y + Math.random() * 1.5, 0.8 + Math.random() * 1.2, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(4, 4)
      return texture
    }

    // 🟪 4. Monumental Calacatta Viola Marble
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

    // 🏺 5. Rich Venetian Terracotta Plaster
    const createClayPlasterTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 1024
      canvas.height = 1024
      const ctx = canvas.getContext('2d')
      
      ctx.fillStyle = '#c9a080'
      ctx.fillRect(0, 0, 1024, 1024)

      for (let i = 0; i < 60; i++) {
        const x = Math.random() * 1024
        const y = Math.random() * 1024
        const r = 120 + Math.random() * 240
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
        grad.addColorStop(0, 'rgba(160, 100, 70, 0.38)')
        grad.addColorStop(0.5, 'rgba(200, 155, 120, 0.20)')
        grad.addColorStop(1, 'rgba(200, 155, 120, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)'
      for (let i = 0; i < 4000; i++) {
        const x = Math.random() * 1024
        const y = Math.random() * 1024
        ctx.fillRect(x, y, 1, 1)
      }

      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      return texture
    }

    // 🍃 6. Luxury Sage Green & Gold Trellis Wallpaper
    const createSageWallpaperTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 512
      const ctx = canvas.getContext('2d')
      
      ctx.fillStyle = '#4e5e54'
      ctx.fillRect(0, 0, 512, 512)

      ctx.fillStyle = 'rgba(64, 78, 69, 0.35)'
      for (let i = 0; i < 15; i++) {
        ctx.beginPath()
        ctx.arc(Math.random() * 512, Math.random() * 512, 60 + Math.random() * 80, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.strokeStyle = 'rgba(201, 169, 110, 0.28)'
      ctx.lineWidth = 1.2
      for (let x = 0; x <= 512; x += 64) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, 512)
        ctx.stroke()

        ctx.fillStyle = 'rgba(201, 169, 110, 0.16)'
        for (let y = 32; y < 512; y += 64) {
          ctx.beginPath()
          ctx.moveTo(x - 6, y)
          ctx.lineTo(x, y - 6)
          ctx.lineTo(x + 6, y)
          ctx.lineTo(x, y + 6)
          ctx.closePath()
          ctx.fill()
        }
      }
      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      return texture
    }

    // 🎨 7. Abstract Fine Art Canvas Texture Generator
    const createArtTexture = (bgColor, strokeColor1, strokeColor2, hasGoldSparks = true) => {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 512
      const ctx = canvas.getContext('2d')
      
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, 512, 512)
      
      ctx.fillStyle = strokeColor1
      ctx.beginPath()
      ctx.arc(220, 240, 130, 0, Math.PI * 2)
      ctx.fill()
      
      ctx.fillStyle = strokeColor2
      ctx.beginPath()
      ctx.ellipse(310, 270, 100, 70, Math.PI / 4, 0, Math.PI * 2)
      ctx.fill()
      
      if (hasGoldSparks) {
        ctx.fillStyle = 'rgba(201, 169, 110, 0.45)'
        for (let i = 0; i < 8; i++) {
          ctx.beginPath()
          ctx.arc(Math.random() * 512, Math.random() * 512, 6 + Math.random() * 14, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      return new THREE.CanvasTexture(canvas)
    }

    // Instantiation
    const woodTexture = createWoodTexture()
    const travertineTexture = createTravertineTexture()
    const boucleTexture = createBoucleTexture()
    const violaTexture = createCalacattaViolaTexture()
    const clayPlasterTexture = createClayPlasterTexture()
    const sageWallpaperTexture = createSageWallpaperTexture()

    // Create high-end abstract wall art textures
    const lobbyArtTex = createArtTexture('#ece5d8', 'rgba(74, 55, 40, 0.42)', 'rgba(201, 169, 110, 0.5)')
    const r2LoungeArtTex = createArtTexture('#faf8f5', 'rgba(74, 28, 48, 0.48)', 'rgba(201, 169, 110, 0.6)')
    const diptychArtTex1 = createArtTexture('#f3ede2', 'rgba(46, 66, 49, 0.45)', 'rgba(74, 55, 40, 0.3)', false)
    const diptychArtTex2 = createArtTexture('#f3ede2', 'rgba(74, 55, 40, 0.4)', 'rgba(201, 169, 110, 0.4)', false)

    // ==========================================
    // 🌐 3D ENVIRONMENT CREATION (Extended Corridor)
    // ==========================================
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xe2d5c8)   // warm soft blush cream
    // Removed fog to prevent the hazy/blurry effect in the distance

    // Camera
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
    // 💡 LIGHTING — Colorful, Warm, Luxury Gallery
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xfff0e5, 0.60)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2d5c8, 0.45)
    hemiLight.position.set(0, 8, 0)
    scene.add(hemiLight)

    const dirLight = new THREE.DirectionalLight(0xfff5ea, 0.45)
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
      color: 0xe8b870,  // rich amber-honey oak — glows beautifully under spotlight
      roughness: 0.72,
      metalness: 0.01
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

    const clayPlasterMat = new THREE.MeshStandardMaterial({
      map: clayPlasterTexture,
      roughness: 0.82,
      bumpMap: clayPlasterTexture,
      bumpScale: 0.012
    })

    const sageWallpaperMat = new THREE.MeshStandardMaterial({
      map: sageWallpaperTexture,
      roughness: 0.65,
      metalness: 0.03
    })

    const boucleMat = new THREE.MeshStandardMaterial({
      map: boucleTexture,
      roughness: 0.88,
      metalness: 0.02
    })

    // 🛋️ Soft Moss Green Bouclé Sofa Material
    const softSofaMat = new THREE.MeshStandardMaterial({
      color: 0x73806a, // elegant, warm soft moss green velvet-bouclé
      map: boucleTexture,
      roughness: 0.85,
      metalness: 0.02
    })

    const cozyRugMat = new THREE.MeshStandardMaterial({
      color: 0xf5eedf,
      roughness: 0.95,
      bumpMap: boucleTexture,
      bumpScale: 0.012
    })

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc9a96e,
      roughness: 0.22,
      metalness: 0.85
    })

    const organicLeafMat = new THREE.MeshStandardMaterial({
      color: 0x2e4231,
      roughness: 0.65,
      metalness: 0.03
    })

    // ==========================================
    // 🪵 SCENE STRUCTURAL CONSTRAINTS (Z-axis Corridor)
    // ==========================================

    // Floor — lush warm travertine marble
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 65), travertineMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0, -12)
    floor.receiveShadow = true
    scene.add(floor)

    // Ceiling — warm cream plaster
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(40, 65), new THREE.MeshStandardMaterial({ color: 0xf0ead8, roughness: 0.9 }))
    ceiling.rotation.x = Math.PI / 2
    ceiling.position.set(0, 4.5, -12)
    scene.add(ceiling)

    // ==========================================
    // ==========================================
    // 🚪 ROOM 01: THE LOBBY OAK SLATS (Z = 5.0 to -2.0)
    // ==========================================
    const lobbyGroup = new THREE.Group()

    // 1. Full-Width Background Wall: Light Oak Fluted Panels
    const backWallGroup = new THREE.Group()
    const woodFluteGeo = new THREE.BoxGeometry(0.12, 4.5, 0.05)
    for (let x = -6.0; x <= 6.0; x += 0.16) {
      const flute = new THREE.Mesh(woodFluteGeo, woodPanelMat)
      flute.position.set(x, 2.25, -2.96)
      flute.castShadow = true
      flute.receiveShadow = true
      backWallGroup.add(flute)
    }
    
    // The dark horizontal niche cutout on the right side of the wood wall
    const wallNiche = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.6, 0.1), darkWalnutMat)
    wallNiche.position.set(3.5, 2.0, -2.94) // sits just in front of the flutes to look like a cutout
    backWallGroup.add(wallNiche)
    
    lobbyGroup.add(backWallGroup)

    // 2. The Long Floating Bar Counter
    const barGroup = new THREE.Group()
    barGroup.position.set(0, 0, -1.8)

    // White marble/travertine top
    const barTop = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.08, 0.7), new THREE.MeshStandardMaterial({ color: 0xfdfdfd, roughness: 0.1, metalness: 0.05 }))
    barTop.position.set(0, 0.95, 0)
    barTop.castShadow = true
    barTop.receiveShadow = true
    barGroup.add(barTop)

    // Dark slatted base under the counter
    const barBaseMat = new THREE.MeshStandardMaterial({ color: 0x221a15, roughness: 0.8 })
    const barBaseGeo = new THREE.BoxGeometry(0.04, 0.95, 0.5)
    for(let x = -4.8; x <= 4.8; x += 0.08) {
      const slat = new THREE.Mesh(barBaseGeo, barBaseMat)
      slat.position.set(x, 0.475, 0)
      slat.castShadow = true
      barGroup.add(slat)
    }
    lobbyGroup.add(barGroup)

    // 3. Wooden Bar Stools
    const barStoolGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.03, 32)
    const barStoolLegGeo = new THREE.CylinderGeometry(0.015, 0.01, 0.7, 8)
    const barStoolMat = new THREE.MeshStandardMaterial({ color: 0xcca070, roughness: 0.6 }) // light wood
    
    for(let i = 0; i < 4; i++) {
      const stool = new THREE.Group()
      stool.position.set(-3.0 + (i * 1.5), 0, -1.4)
      
      const seat = new THREE.Mesh(barStoolGeo, barStoolMat)
      seat.position.y = 0.7
      seat.castShadow = true
      stool.add(seat)

      // 4 legs
      const legDist = 0.1
      const legPositions = [[-legDist, -legDist], [legDist, -legDist], [-legDist, legDist], [legDist, legDist]]
      legPositions.forEach(pos => {
        const leg = new THREE.Mesh(barStoolLegGeo, barStoolMat)
        leg.position.set(pos[0], 0.35, pos[1])
        leg.castShadow = true
        stool.add(leg)
      })
      
      // footrest ring
      const footrest = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.12, 16), barStoolMat)
      footrest.rotation.x = Math.PI / 2
      footrest.position.y = 0.25
      stool.add(footrest)

      lobbyGroup.add(stool)
    }





    // Dummy meshes to satisfy animation/disposal variables safely
    lobbyPainting = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial())
    lobbyPainting.visible = false
    lobbyGroup.add(lobbyPainting)

    lobbyPaintingFrame = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial())
    lobbyPaintingFrame.visible = false
    lobbyGroup.add(lobbyPaintingFrame)

    peachBoucleMat = new THREE.MeshStandardMaterial({ color: 0x000000, visible: false })

    // ===================================================
    // 🏛️ DECORATIVE WAINSCOTING TILES — LOBBY SIDE WALLS
    // ===================================================
    const tileMat = new THREE.MeshStandardMaterial({ color: 0xf2e8d9, roughness: 0.35, metalness: 0.05 })
    const groutMat = new THREE.MeshStandardMaterial({ color: 0xc9a96e, roughness: 0.3, metalness: 0.6 }) // brass grout
    const tileBaseMat = new THREE.MeshStandardMaterial({ color: 0xe8ddd0, roughness: 0.6 })

    // Helper: add a panel tile grid to a wall
    const addTileWall = (group, wallX, rotY, zStart, zEnd) => {
      const tileW = 0.55, tileH = 0.55, tileDepth = 0.025, groutW = 0.03

      // Flat backing panel
      const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.6, Math.abs(zEnd - zStart)), tileBaseMat)
      backPanel.position.set(wallX, 1.4, (zStart + zEnd) / 2)
      backPanel.rotation.y = rotY
      group.add(backPanel)

      // Brass horizontal divider rails
      for (let y of [0.75, 1.4, 2.05]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, Math.abs(zEnd - zStart) + 0.1), groutMat)
        rail.position.set(wallX + (rotY === 0 ? 0.05 : -0.05), y, (zStart + zEnd) / 2)
        group.add(rail)
      }

      // Tile grid
      const cols = Math.floor(Math.abs(zEnd - zStart) / (tileW + groutW))
      const rows = 3
      const totalZ = cols * tileW + (cols - 1) * groutW
      const startZ = (zStart + zEnd) / 2 - totalZ / 2

      for (let r = 0; r < rows; r++) {
        const y = 0.85 + r * (tileH + groutW)
        for (let c = 0; c < cols; c++) {
          const z = startZ + c * (tileW + groutW) + tileW / 2

          // Tile face
          const tile = new THREE.Mesh(new THREE.BoxGeometry(0.04, tileH, tileW), tileMat)
          const xOff = rotY === 0 ? 0.08 : -0.08
          tile.position.set(wallX + xOff, y, z)
          tile.castShadow = true
          tile.receiveShadow = true
          group.add(tile)

          // Brass grout border (thin frame ring around each tile)
          const frameGeo = new THREE.BoxGeometry(0.05, tileH + groutW, tileW + groutW)
          const frameMesh = new THREE.Mesh(frameGeo, groutMat)
          frameMesh.position.set(wallX + xOff * 0.6, y, z)
          group.add(frameMesh)
        }
      }

      // Top brass capping cornice strip
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, Math.abs(zEnd - zStart) + 0.1), groutMat)
      cornice.position.set(wallX + (rotY === 0 ? 0.05 : -0.05), 2.35, (zStart + zEnd) / 2)
      group.add(cornice)
    }

    // Right wall tiles (X = +4.0, runs Z = 4.0 to -2.8)
    addTileWall(lobbyGroup, 4.05, 0, -2.8, 4.0)

    // Left wall tiles (X = -4.0, runs Z = 4.0 to -2.8)
    addTileWall(lobbyGroup, -4.05, Math.PI, -2.8, 4.0)

    scene.add(lobbyGroup)

    // 🔦 Scalloped Spotlights on the back wood wall (Matching the Instagram Reel)
    for(let i = 0; i < 5; i++) {
      const spot = new THREE.SpotLight(0xffebd6, 3.0, 8, Math.PI / 4.5, 0.5, 1.2)
      const xPos = -4.0 + (i * 2.0)
      spot.position.set(xPos, 4.4, -2.2)
      spot.target.position.set(xPos, 2.0, -2.96)
      spot.castShadow = true
      spot.shadow.bias = -0.001
      scene.add(spot)
      scene.add(spot.target)
    }

    // ==========================================
    // 🚪 ROOM 02: CLAY TERRACOTTA LOUNGE (Z = -2.0 to -10.0)
    // ==========================================
    const room2Group = new THREE.Group()
    room2Group.position.set(0, 0, -8.0)

    // 🏠 Side Walls — Deep charcoal with beautiful fluted travertine columns glowing in the dark
    const darkWallMat = new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.9, metalness: 0.0 })
    const leftWallR2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.5, 8.0), darkWallMat)
    leftWallR2.position.set(-4.0, 2.25, 0)
    leftWallR2.receiveShadow = true
    room2Group.add(leftWallR2)

    // Fluted travertine columns on left wall — glow warmly under cove lights
    const flutedColGeoL = new THREE.CylinderGeometry(0.055, 0.055, 3.6, 10)
    for (let z = -3.0; z <= 3.0; z += 1.5) {
      const col = new THREE.Mesh(flutedColGeoL, travertineMat)
      col.position.set(-3.93, 1.8, z)
      col.castShadow = true
      room2Group.add(col)
      // Brass cap at top
      const capL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.06, 10), brassMat)
      capL.position.set(-3.93, 3.63, z)
      room2Group.add(capL)
    }
    // Left wall horizontal brass rail
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 7.6), brassMat)
    railL.position.set(-3.93, 1.1, 0)
    room2Group.add(railL)

    // Right Wall: warm clay plaster base
    const rightWallR2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.5, 8.0), clayPlasterMat)
    rightWallR2.position.set(4.0, 2.25, 0)
    rightWallR2.receiveShadow = true
    room2Group.add(rightWallR2)

    // Right Wall decorative fluted travertine columns
    const flutedColGeoR = new THREE.CylinderGeometry(0.055, 0.055, 3.6, 10)
    for (let z = -3.0; z <= 3.0; z += 1.5) {
      const col = new THREE.Mesh(flutedColGeoR, travertineMat)
      col.position.set(3.93, 1.8, z)
      col.castShadow = true
      room2Group.add(col)
      const capR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.06, 10), brassMat)
      capR.position.set(3.93, 3.63, z)
      room2Group.add(capR)
    }
    const railR = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 7.6), brassMat)
    railR.position.set(3.93, 1.1, 0)
    room2Group.add(railR)

    // ⚜️ Concealed Linear LED Ceiling Cove Lights (Horizontal glowing light strips along the ceiling edge)
    const coveLightL = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.05, 8.0),
      new THREE.MeshBasicMaterial({ color: 0xffddaa })
    )
    coveLightL.position.set(-3.94, 4.38, 0)
    room2Group.add(coveLightL)

    const coveLightR = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.05, 8.0),
      new THREE.MeshBasicMaterial({ color: 0xffddaa })
    )
    coveLightR.position.set(3.94, 4.38, 0)
    room2Group.add(coveLightR)

    // Elegant thin wood molding panels framing the walls
    const moldingGeo = new THREE.BoxGeometry(0.012, 2.8, 1.8)
    for (let i = 0; i < 2; i++) {
      const zPos = -1.8 + i * 3.6
      
      const leftMolding = new THREE.Mesh(moldingGeo, darkWalnutMat)
      leftMolding.position.set(-3.94, 2.25, zPos)
      leftMolding.castShadow = true
      room2Group.add(leftMolding)

      const rightMolding = new THREE.Mesh(moldingGeo, darkWalnutMat)
      rightMolding.position.set(3.94, 2.25, zPos)
      rightMolding.castShadow = true
      room2Group.add(rightMolding)
    }

    // 🔥 Modern Floating Cantilevered Calacatta Viola Fireplace Console
    const fireplaceGroup = new THREE.Group()
    fireplaceGroup.position.set(-2.8, 0, 2.0)

    // Floating Calacatta Viola Hearth Block
    const violaConsole = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.44, 0.8), violaMat)
    violaConsole.position.set(0, 0.44, -0.05)
    violaConsole.castShadow = true
    violaConsole.receiveShadow = true
    fireplaceGroup.add(violaConsole)

    // Recessed burning fire slot (Charcoal-finish interior box)
    const fireSlot = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.22, 0.52), darkWalnutMat)
    fireSlot.position.set(0, 0.46, 0.12)
    fireplaceGroup.add(fireSlot)

    // Floor-to-ceiling sleek marble wall backdrop behind fireplace
    const violaBackdrop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.16, 0.15), violaMat)
    violaBackdrop.position.set(0, 1.52, -0.32)
    violaBackdrop.castShadow = true
    fireplaceGroup.add(violaBackdrop)

    room2Group.add(fireplaceGroup)

    // Fireplace inner glow
    const fireSpot = new THREE.PointLight(0xffaa44, 2.5, 3.0)
    fireSpot.position.set(-2.8, 0.5, 2.15)
    room2Group.add(fireSpot)

    // 🛋️ COZY LIVING ROOM RUG (Centered in the room)
    const r2Rug = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.8), cozyRugMat)
    r2Rug.rotation.x = -Math.PI / 2
    r2Rug.position.set(-2.5, 0.005, -1.8)
    r2Rug.receiveShadow = true
    room2Group.add(r2Rug)

    // 🛋️ LUXURY SEGMENTED CLOUD SOFA (Placed against the left wall, exactly under the artwork)
    const sofaGroup = new THREE.Group()
    sofaGroup.position.set(-3.7, 0, -1.8)
    sofaGroup.rotation.y = 0 // Faces +X (towards the center of the room)

    // Matte Gold Plinth Base
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.04, 0.88), brassMat)
    plinth.position.y = 0.02
    plinth.castShadow = true
    sofaGroup.add(plinth)

    // Elegant modern curved sofa seat cushion
    const sofaSeatMain = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.28, 1.4), softSofaMat)
    sofaSeatMain.position.set(0.04, 0.18, 0)
    sofaSeatMain.castShadow = true
    sofaSeatMain.receiveShadow = true
    sofaGroup.add(sofaSeatMain)

    const sofaSeatLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 24), softSofaMat)
    sofaSeatLeft.rotation.x = Math.PI / 2
    sofaSeatLeft.position.set(0.04, 0.18, -0.7)
    sofaSeatLeft.castShadow = true
    sofaSeatLeft.receiveShadow = true
    sofaGroup.add(sofaSeatLeft)

    const sofaSeatRight = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 24), softSofaMat)
    sofaSeatRight.rotation.x = Math.PI / 2
    sofaSeatRight.position.set(0.04, 0.18, 0.7)
    sofaSeatRight.castShadow = true
    sofaSeatRight.receiveShadow = true
    sofaGroup.add(sofaSeatRight)

    // Elegant modern curved backrest bolsters
    const backrestMain = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 1.4), softSofaMat)
    backrestMain.position.set(-0.24, 0.46, 0)
    backrestMain.castShadow = true
    sofaGroup.add(backrestMain)

    const backrestLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.44, 24), softSofaMat)
    backrestLeft.rotation.x = Math.PI / 2
    backrestLeft.position.set(-0.24, 0.46, -0.7)
    backrestLeft.castShadow = true
    sofaGroup.add(backrestLeft)

    const backrestRight = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.44, 24), softSofaMat)
    backrestRight.rotation.x = Math.PI / 2
    backrestRight.position.set(-0.24, 0.46, 0.7)
    backrestRight.castShadow = true
    sofaGroup.add(backrestRight)

    // 🧸 Cozy cushions & pillows (Terracotta & Soft cream)
    const pillowL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.08), cozyRugMat)
    pillowL.position.set(-0.1, 0.38, -0.45)
    pillowL.rotation.set(0.1, 0.25, -0.15)
    pillowL.castShadow = true
    sofaGroup.add(pillowL)

    const pillowR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.08), new THREE.MeshStandardMaterial({ color: 0xc47e6a, roughness: 0.9 }))
    pillowR.position.set(-0.1, 0.38, 0.45)
    pillowR.rotation.set(0.1, -0.25, 0.15)
    pillowR.castShadow = true
    sofaGroup.add(pillowR)

    // 🧣 Cozy throw blanket hanging over the sofa back
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.012, 0.55), cozyRugMat)
    blanket.position.set(-0.2, 0.54, 0)
    blanket.rotation.set(0, 0, -0.12)
    blanket.castShadow = true
    sofaGroup.add(blanket)

    room2Group.add(sofaGroup)

    // 🛋️ SMALL SOFA CHAIR 1 — Left side of table, open side faces Chair 2
    const loungeChair = new THREE.Group()
    loungeChair.position.set(-2.5, 0, -3.2) 
    loungeChair.rotation.y = Math.PI / 2  // Open arc faces +Z toward Chair 2

    // Floating Brass Pedestal Plinth
    const chairPlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.06, 32), brassMat)
    chairPlinth.position.y = 0.03
    chairPlinth.castShadow = true
    loungeChair.add(chairPlinth)

    // Circular seat cushion
    const seatCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.18, 32), softSofaMat)
    seatCushion.position.y = 0.15
    seatCushion.castShadow = true
    seatCushion.receiveShadow = true
    loungeChair.add(seatCushion)

    // Sweeping wrap-around scoop backrest
    const scoopBackGeo = new THREE.CylinderGeometry(0.34, 0.36, 0.36, 32, 1, true, -Math.PI / 1.3, Math.PI * 2 / 1.3)
    const scoopBack = new THREE.Mesh(scoopBackGeo, softSofaMat)
    scoopBack.position.y = 0.33
    scoopBack.castShadow = true
    loungeChair.add(scoopBack)

    // Accent pillow
    const chairPillow = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.06), new THREE.MeshStandardMaterial({ color: 0xc47e6a, roughness: 0.9 }))
    chairPillow.position.set(-0.06, 0.24, 0)
    chairPillow.rotation.set(0.18, 0, 0)
    chairPillow.castShadow = true
    loungeChair.add(chairPillow)

    room2Group.add(loungeChair)

    // 🛋️ SMALL SOFA CHAIR 2 — Right side of table, open side faces Chair 1
    const loungeChair2 = new THREE.Group()
    loungeChair2.position.set(-2.5, 0, -0.4) 
    loungeChair2.rotation.y = Math.PI / 2  // Mirror of Chair 1 — same open arc direction for symmetric look

    const chairPlinth2 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.06, 32), brassMat)
    chairPlinth2.position.y = 0.03
    chairPlinth2.castShadow = true
    loungeChair2.add(chairPlinth2)

    const seatCushion2 = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.18, 32), softSofaMat)
    seatCushion2.position.y = 0.15
    seatCushion2.castShadow = true
    seatCushion2.receiveShadow = true
    loungeChair2.add(seatCushion2)

    const scoopBack2 = new THREE.Mesh(scoopBackGeo, softSofaMat)
    scoopBack2.position.y = 0.33
    scoopBack2.castShadow = true
    loungeChair2.add(scoopBack2)

    const chairPillow2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.06), new THREE.MeshStandardMaterial({ color: 0xc47e6a, roughness: 0.9 }))
    chairPillow2.position.set(-0.06, 0.24, 0)
    chairPillow2.rotation.set(0.18, 0, 0)
    chairPillow2.castShadow = true
    loungeChair2.add(chairPillow2)

    room2Group.add(loungeChair2)

    // ☕ NESTED DESIGNER COFFEE TABLES (Centered perfectly between the big sofa and small chairs)
    const coffeeTable = new THREE.Group()
    coffeeTable.position.set(-2.5, 0, -1.8)

    // Table A: Lower, large organic travertine table
    const tableTopA = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 32), travertineMat)
    tableTopA.position.set(-0.15, 0.14, 0.1)
    tableTopA.castShadow = true
    coffeeTable.add(tableTopA)

    const tableBaseA = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 32), darkWalnutMat)
    tableBaseA.position.set(-0.15, 0.06, 0.1)
    tableBaseA.castShadow = true
    coffeeTable.add(tableBaseA)

    // Table B: Higher, smaller circular polished glass & brass table overlapping Table A
    const tableTopB = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.015, 32),
      new THREE.MeshStandardMaterial({ color: 0x120e0b, roughness: 0.05, metalness: 0.9, transparent: true, opacity: 0.7 })
    )
    tableTopB.position.set(0.15, 0.26, -0.1)
    tableTopB.castShadow = true
    coffeeTable.add(tableTopB)

    const tableBaseB = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.25, 32), brassMat)
    tableBaseB.position.set(0.15, 0.125, -0.1)
    tableBaseB.castShadow = true
    coffeeTable.add(tableBaseB)

    // Sleek mini brass vase accent
    const miniVase = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.12, 16), brassMat)
    miniVase.position.set(0.15, 0.32, -0.1)
    miniVase.castShadow = true
    coffeeTable.add(miniVase)

    room2Group.add(coffeeTable)

    // 🖼️ OVERHEAD SPOTLIGHTED ARTWORK
    const loungePainting = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 1.8),
      new THREE.MeshStandardMaterial({ map: r2LoungeArtTex, roughness: 0.82 })
    )
    loungePainting.position.set(-3.92, 2.25, -1.8)
    loungePainting.rotation.y = Math.PI / 2
    loungePainting.castShadow = true
    room2Group.add(loungePainting)

    const loungePaintingFrame = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.9, 0.04), darkWalnutMat)
    loungePaintingFrame.position.set(-3.94, 2.25, -1.8)
    loungePaintingFrame.rotation.y = Math.PI / 2
    room2Group.add(loungePaintingFrame)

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

    // 🏛️ 3. Tightly Fluted Travertine Vanity Wall
    const flutedWallGroup = new THREE.Group()
    const fluteGeo = new THREE.CylinderGeometry(0.045, 0.045, 4.5, 12, 1)
    for (let z = -3.8; z <= -0.6; z += 0.09) {
      const flute = new THREE.Mesh(fluteGeo, travertineMat)
      flute.position.set(3.84, 2.25, z)
      flute.castShadow = true
      flute.receiveShadow = true
      flutedWallGroup.add(flute)
    }
    room2Group.add(flutedWallGroup)

    // Double Washbasin Vanity (Right)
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
    mirror1.position.set(3.76, 1.8, -1.6)
    room2Group.add(mirror1)

    const mirror2 = new THREE.Mesh(mirrorRingGeo, mirrorMat)
    mirror2.rotation.y = -Math.PI / 2
    mirror2.position.set(3.76, 1.8, -2.8)
    room2Group.add(mirror2)

    // Floor-to-ceiling vertical brass division pipes
    for (let z = -0.5; z <= 2.5; z += 0.85) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4.5, 8), brassMat)
      pipe.position.set(2.8, 2.25, z)
      pipe.castShadow = true
      room2Group.add(pipe)
    }

    scene.add(room2Group)

    // Room 2 Spotlights — dramatic warm amber cinema lighting
    const r2Spot = new THREE.SpotLight(0xffcc70, 10.0, 10, Math.PI / 4.5, 0.5, 1.2)
    r2Spot.position.set(-2.8, 4.3, -8.0)
    r2Spot.target.position.set(-2.8, 0, -8.0)
    r2Spot.castShadow = true
    r2Spot.shadow.bias = -0.001
    scene.add(r2Spot)
    scene.add(r2Spot.target)

    const r2SpotGold = new THREE.SpotLight(0xffaa44, 8.0, 10, Math.PI / 5, 0.5, 1.2)
    r2SpotGold.position.set(3.2, 4.2, -7.5)
    r2SpotGold.target.position.set(3.9, 1.8, -7.5)
    r2SpotGold.castShadow = true
    scene.add(r2SpotGold)
    scene.add(r2SpotGold.target)

    // Dedicated spotlight for wall painting in lounge
    const artLoungeSpot = new THREE.SpotLight(0xffe8aa, 9.0, 8, Math.PI / 5.5, 0.4, 1.0)
    artLoungeSpot.position.set(-2.6, 4.2, -9.8)
    artLoungeSpot.target.position.set(-3.95, 2.25, -9.8)
    artLoungeSpot.castShadow = true
    scene.add(artLoungeSpot)
    scene.add(artLoungeSpot.target)

    // Focused sofa illumination
    const r2SofaSpot = new THREE.SpotLight(0xffcc88, 7.0, 8, Math.PI / 4.5, 0.6, 1.2)
    r2SofaSpot.position.set(-2.8, 4.2, -6.2)
    r2SofaSpot.target.position.set(-2.8, 0.2, -6.2)
    scene.add(r2SofaSpot)
    scene.add(r2SofaSpot.target)

    // ==========================================
    // 🚪 ROOM 03: SAGE WALLPAPER SANCTUARY (Z = -10.0 to -18.0)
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

    // 🪑 ROUND COZY TEXTURED RUG (Reading Nook)
    const r3Rug = new THREE.Mesh(new THREE.RingGeometry(0, 0.95, 32), cozyRugMat)
    r3Rug.rotation.x = -Math.PI / 2
    r3Rug.position.set(-2.3, 0.005, -0.6)
    r3Rug.receiveShadow = true
    room3Group.add(r3Rug)

    // 🪑 PREMIUM SAGE-CREAM BOUCLÉ ORGANIC LOUNGE CHAIR
    const armchair = new THREE.Group()
    armchair.position.set(-2.3, 0, -0.6)
    armchair.rotation.y = 0.55

    // Splayed wood & brass splayed legs
    const legGeo = new THREE.CylinderGeometry(0.016, 0.01, 0.14, 8)
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI / 2) + Math.PI / 4
      const leg = new THREE.Mesh(legGeo, darkWalnutMat)
      leg.position.set(Math.cos(angle) * 0.24, 0.07, Math.sin(angle) * 0.24)
      leg.rotation.z = -Math.cos(angle) * 0.2
      leg.rotation.x = Math.sin(angle) * 0.2
      leg.castShadow = true
      armchair.add(leg)

      // Gold leg tip cap
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 8), brassMat)
      cap.position.set(Math.cos(angle) * 0.26, 0.015, Math.sin(angle) * 0.26)
      cap.rotation.z = -Math.cos(angle) * 0.2
      cap.rotation.x = Math.sin(angle) * 0.2
      armchair.add(cap)
    }

    // Organic round seat cushion
    const nookSeatBase = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.2, 32), boucleMat)
    nookSeatBase.position.y = 0.24
    nookSeatBase.castShadow = true
    nookSeatBase.receiveShadow = true
    armchair.add(nookSeatBase)

    // Sweeping wrap-around organic scoop backrest
    const backGroup = new THREE.Group()
    for (let theta = -Math.PI / 1.4; theta <= Math.PI / 1.4; theta += Math.PI / 6) {
      const segment = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.42, 16), boucleMat)
      const r = 0.33
      segment.position.set(Math.cos(theta) * r, 0.46, Math.sin(theta) * r)
      segment.rotation.y = -theta
      segment.castShadow = true
      backGroup.add(segment)
    }
    armchair.add(backGroup)

    room3Group.add(armchair)

    // 💡 SIDE TABLE & WARM GLOW GLASS LAMP
    const sideTableGroup = new THREE.Group()
    sideTableGroup.position.set(-1.8, 0, -1.5)

    const sideTable = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.5, 16), brassMat)
    sideTable.position.y = 0.25
    sideTable.castShadow = true
    sideTableGroup.add(sideTable)

    const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0xffcc88, roughness: 0.1, transparent: true, opacity: 0.85 }))
    lampShade.position.y = 0.57
    lampShade.castShadow = true
    sideTableGroup.add(lampShade)

    const lampGlow = new THREE.PointLight(0xffaa44, 1.5, 3.0)
    lampGlow.position.set(0, 0.57, 0)
    sideTableGroup.add(lampGlow)

    room3Group.add(sideTableGroup)

    // 🌿 LUSH FIDDLE-LEAF FIG PLANT IN CLAY POT
    const plantGroup = new THREE.Group()
    plantGroup.position.set(-3.2, 0, 2.5)

    const clayPot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.44, 16), travertineMat)
    clayPot.position.y = 0.22
    clayPot.castShadow = true
    clayPot.receiveShadow = true
    plantGroup.add(clayPot)

    const mainStem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.25, 8), darkWalnutMat)
    mainStem.position.set(0, 0.85, 0)
    mainStem.rotation.z = -0.06
    mainStem.rotation.x = 0.08
    mainStem.castShadow = true
    plantGroup.add(mainStem)

    const leafGeo = new THREE.SphereGeometry(0.18, 12, 12)
    leafGeo.scale(1.0, 0.03, 1.6)
    for (let i = 0; i < 8; i++) {
      const leaf = new THREE.Mesh(leafGeo, organicLeafMat)
      const relativeY = 0.5 + i * 0.12
      const angle = i * 1.35
      leaf.position.set(Math.cos(angle) * 0.1, relativeY, Math.sin(angle) * 0.1)
      leaf.rotation.y = angle
      leaf.rotation.x = 0.22 + Math.random() * 0.1
      leaf.rotation.z = 0.15
      leaf.castShadow = true
      plantGroup.add(leaf)
    }

    room3Group.add(plantGroup)

    // 🍃 Sage Green Wallpaper wall
    const alcoveWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.5, 8.0), sageWallpaperMat)
    alcoveWall.position.set(3.9, 2.25, 0)
    alcoveWall.receiveShadow = true
    room3Group.add(alcoveWall)

    // 🏺 4 Recessed 3D Niches
    const nicheGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.22, 32)
    const sculptureGeo = new THREE.CylinderGeometry(0.05, 0.08, 0.35, 16)
    for (let i = 0; i < 4; i++) {
      const zPos = -2.4 + i * 1.6
      
      const nicheBack = new THREE.Mesh(nicheGeo, darkWalnutMat)
      nicheBack.rotation.z = Math.PI / 2
      nicheBack.position.set(3.92, 1.8, zPos)
      room3Group.add(nicheBack)
      
      const nicheFrame = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.44, 32), brassMat)
      nicheFrame.rotation.y = -Math.PI / 2
      nicheFrame.position.set(3.84, 1.8, zPos)
      room3Group.add(nicheFrame)

      const sculpture = new THREE.Mesh(sculptureGeo, travertineMat)
      sculpture.position.set(3.7, 1.65, zPos)
      sculpture.castShadow = true
      room3Group.add(sculpture)

      const nicheLight = new THREE.PointLight(0xffddaa, 0.85, 1.5)
      nicheLight.position.set(3.6, 1.8, zPos)
      room3Group.add(nicheLight)
    }

    // Low travertine bench below alcoves
    const r3Bench = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.28, 6.4), travertineMat)
    r3Bench.position.set(3.4, 0.14, 0)
    r3Bench.castShadow = true
    r3Bench.receiveShadow = true
    room3Group.add(r3Bench)

    // 🖼️ DIPIYCH GALLERY PORTRAITS
    const printFrameGeo = new THREE.BoxGeometry(0.04, 1.1, 0.8), printMat = darkWalnutMat
    
    const print1Frame = new THREE.Mesh(printFrameGeo, printMat)
    print1Frame.position.set(3.88, 2.8, -0.8)
    room3Group.add(print1Frame)

    const print1 = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 1.04), new THREE.MeshStandardMaterial({ map: diptychArtTex1, roughness: 0.82 }))
    print1.position.set(3.85, 2.8, -0.8)
    print1.rotation.y = -Math.PI / 2
    room3Group.add(print1)

    const print2Frame = new THREE.Mesh(printFrameGeo, printMat)
    print2Frame.position.set(3.88, 2.8, 0.8)
    room3Group.add(print2Frame)

    const print2 = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 1.04), new THREE.MeshStandardMaterial({ map: diptychArtTex2, roughness: 0.82 }))
    print2.position.set(3.85, 2.8, 0.8)
    print2.rotation.y = -Math.PI / 2
    room3Group.add(print2)

    scene.add(room3Group)

    // Room 3 spotlights
    const r3Spot = new THREE.SpotLight(0xffcc88, 6.5, 9, Math.PI / 4, 0.6, 1.0)
    r3Spot.position.set(3.0, 4.2, -16.0)
    r3Spot.target.position.set(3.9, 1.8, -16.0)
    r3Spot.castShadow = true
    scene.add(r3Spot)
    scene.add(r3Spot.target)

    // Reading nook spotlight — highlight the chair and lamp
    const r3NookSpot = new THREE.SpotLight(0xffddaa, 5.5, 7, Math.PI / 4.5, 0.6, 1.1)
    r3NookSpot.position.set(-1.5, 4.2, -16.4)
    r3NookSpot.target.position.set(-2.3, 0.2, -16.6)
    r3NookSpot.castShadow = true
    scene.add(r3NookSpot)
    scene.add(r3NookSpot.target)

    // ==========================================
    // 🚪 ROOM 04: EXIT PORTAL & ROMAN ARCH (Z = -18.0 to -26.0)
    // ==========================================
    const room4Group = new THREE.Group()
    room4Group.position.set(0, 0, -24.0)

    // Symmetrical columns supporting the semicircular arch
    const archColumnGeo = new THREE.BoxGeometry(0.38, 2.25, 0.5)
    
    const archLeftCol = new THREE.Mesh(archColumnGeo, violaMat)
    archLeftCol.position.set(-1.3, 1.125, 0)
    archLeftCol.castShadow = true
    room4Group.add(archLeftCol)

    const archRightCol = new THREE.Mesh(archColumnGeo, violaMat)
    archRightCol.position.set(1.3, 1.125, 0)
    archRightCol.castShadow = true
    room4Group.add(archRightCol)

    // 🏛️ SOARING CLASSICAL SEMICIRCULAR ROMAN ARCH
    const archRingGeo = new THREE.TorusGeometry(1.3, 0.19, 16, 48, Math.PI)
    const archRing = new THREE.Mesh(archRingGeo, violaMat)
    archRing.position.set(0, 2.25, 0) 
    archRing.castShadow = true
    room4Group.add(archRing)

    // Back plaster wall
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), clayPlasterMat)
    backWall.position.set(0, 2.25, -2.5)
    backWall.receiveShadow = true
    room4Group.add(backWall)

    // Face Portrait Canvas Art centered inside doorway at the end of corridor
    const faceArtCanvas = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.6),
      new THREE.MeshStandardMaterial({
        color: 0x4a3728,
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

    // Symmetrical portal lighting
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
      color: 0xffe8c4,
      size: 0.025,
      transparent: true,
      opacity: 0.55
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
      let targetZ = z - 2.2

      if (progress < 0.25) {
        // Room 1: Angled reveal shot — left side showing wood slats, right marble slab
        const factor = progress / 0.25
        x = THREE.MathUtils.lerp(1.8, 2.4, factor)  // shifted left to center the scene
        y = 1.30
        targetX = THREE.MathUtils.lerp(0.2, -1.2, factor)  // look toward center-left
      } else if (progress < 0.55) {
        // Room 2: Fireplace Depth Glide
        const factor = (progress - 0.25) / 0.30
        x = THREE.MathUtils.lerp(2.6, 2.0, factor)
        y = 1.35
        targetX = THREE.MathUtils.lerp(-1.8, -1.4, factor)
      } else if (progress < 0.80) {
        // Room 3: Slat Dividers & Washbasin Orbit
        const factor = (progress - 0.55) / 0.25
        x = THREE.MathUtils.lerp(2.0, 2.5, factor)
        y = 1.35
        targetX = THREE.MathUtils.lerp(-1.4, -1.8, factor)
      } else {
        // Room 4: Grand Symmetrical Portal Entrance
        const factor = (progress - 0.80) / 0.20
        x = THREE.MathUtils.lerp(2.5, 0.0, factor)
        y = THREE.MathUtils.lerp(1.35, 1.45, factor)
        targetX = THREE.MathUtils.lerp(-1.8, 0.0, factor)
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

      // Rotate small lobby sculpture subtle details
      lobbyPainting.rotation.z = Math.sin(elapsed * 0.15) * 0.02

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
      
      const safeDispose = (res) => {
        if (!res) return
        try {
          if (res.geometry) res.geometry.dispose()
          if (res.material) {
            if (Array.isArray(res.material)) {
              res.material.forEach(m => { if (m && m.dispose) m.dispose() })
            } else if (res.material.dispose) {
              res.material.dispose()
            }
          }
          if (res.dispose) res.dispose()
        } catch (e) {
          // Silent catch to prevent React unmount crashes
        }
      }

      // Disposal of structural elements and textures
      safeDispose(floor)
      safeDispose(ceiling)
      
      safeDispose(woodTexture)
      safeDispose(travertineTexture)
      safeDispose(boucleTexture)
      safeDispose(violaTexture)
      safeDispose(clayPlasterTexture)
      safeDispose(sageWallpaperTexture)

      safeDispose(lobbyArtTex)
      safeDispose(r2LoungeArtTex)
      safeDispose(diptychArtTex1)
      safeDispose(diptychArtTex2)
      
      // Materials
      safeDispose(woodPanelMat)
      safeDispose(darkWalnutMat)
      safeDispose(travertineMat)
      safeDispose(boucleMat)
      safeDispose(softSofaMat)
      safeDispose(cozyRugMat)
      safeDispose(brassMat)
      safeDispose(organicLeafMat)
      safeDispose(violaMat)
      safeDispose(clayPlasterMat)
      safeDispose(sageWallpaperMat)
      safeDispose(peachBoucleMat)
      
      // Geometries
      safeDispose(foyerRugGeo)
      safeDispose(counterTopGeo)
      safeDispose(counterBaseGeo)
      safeDispose(stoolSeatGeo)
      safeDispose(stoolLegGeo)
      safeDispose(seat2Geo)
      safeDispose(foyerChairBackGeo)
      safeDispose(pedestalBaseGeo)
      safeDispose(pedestalTopGeo)
      safeDispose(plinth1Geo)
      safeDispose(plinth2Geo)
      safeDispose(plinthTrayGeo)

      safeDispose(motesGeo)
      safeDispose(motesMat)

      // Room elements
      safeDispose(leftWallR2)
      safeDispose(rightWallR2)
      safeDispose(vanityCounter)
      safeDispose(alcoveWall)
      safeDispose(r3Bench)
      safeDispose(archLeftCol)
      safeDispose(archRightCol)
      safeDispose(backWall)
      safeDispose(faceArtCanvas)
      safeDispose(canvasFrame)

      safeDispose(r2Rug)
      safeDispose(loungePainting)
      safeDispose(lobbyPainting)

      safeDispose(r3Rug)
      safeDispose(sideTable)
      safeDispose(lampShade)

      safeDispose(clayPot)
      safeDispose(mainStem)
      safeDispose(leafGeo)

      safeDispose(print1Frame)
      safeDispose(print1)
      safeDispose(print2Frame)
      safeDispose(print2)

      safeDispose(moldingGeo)
      safeDispose(nicheGeo)
      safeDispose(sculptureGeo)
      safeDispose(archColumnGeo)
      safeDispose(archRingGeo)

      // pillowGeo, pillowL, pillowR, blanket removed with old Room 1 redesign

      // WebGL Renderer cleanup
      if (renderer) {
        try {
          renderer.dispose()
        } catch(e) {}
      }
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
