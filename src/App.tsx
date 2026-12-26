import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stats } from '@react-three/drei'
import { Fretboard } from './scene/Fretboard.tsx'

function App() {
  return (
    // Canvas fills its parent (#root), which index.css sizes to the whole window.
    <Canvas camera={{ position: [2, 3, 4], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={['#1A1840']} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 2]} intensity={1.5} />
      <Fretboard />
      {/* Dev helpers: drag to orbit, fps counter in the corner. */}
      <OrbitControls target={[2, 0, 0]} />
      <Stats />
    </Canvas>
  )
}

export default App
