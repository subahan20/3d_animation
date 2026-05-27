import React, { useState } from 'react'
import ScrollDriver from '@components/ScrollDriver'
import Canvas from '@scene/Canvas'
import ImmersivePanels from '@components/ImmersivePanels'
import Vignette from '@components/Vignette'
import UI from '@components/UI'
import EnquiryModal from '@components/EnquiryModal'
import Cursor from '@components/Cursor'

export default function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)

  return (
    <div 
      className="ici-gallery-app"
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden'
      }}
    >
      {/* 1. ScrollDriver — z:10 */}
      <ScrollDriver />

      {/* 2. Canvas — z:0 (Real-time 3D elements) */}
      <Canvas />

      {/* 3. ImmersivePanels — z:1 (High-definition photographic room snaps) */}
      {/* <ImmersivePanels /> */}

      {/* 4. Vignette — z:15 (radial gradient, pointer-events:none) */}
      {/* <Vignette /> */}

      {/* 5. UI — z:20 */}
      <UI onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      {/* 6. EnquiryModal — z:25 */}
      <EnquiryModal isOpen={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />

      {/* 7. Cursor — z:30 */}
      <Cursor />
    </div>
  )
}
