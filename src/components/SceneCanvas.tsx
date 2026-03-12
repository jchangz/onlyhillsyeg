import { Canvas } from '@react-three/fiber'
import { Environment, Grid, Stats } from '@react-three/drei'
import SceneCamera, { type CameraView } from './SceneCamera'

export type SceneProps = {
  view: CameraView
}

function Scene({ view }: SceneProps) {
  return (
    <>
      <Environment preset="studio" />
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="blue" metalness={0.5} roughness={0.8} />
      </mesh>
      <Grid
        args={[20, 20]}
        position={[0, -5, 0]}
        cellColor="#1e293b"
        sectionColor="#334155"
        fadeDistance={30}
        infiniteGrid
      />
      <SceneCamera view={view} />
    </>
  )
}

export default function SceneCanvas({ view }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [8, 6, 10], fov: 55 }}
      gl={{ antialias: true }}
      style={{ width: '100vw', height: '100vh', display: 'block' }}
    >
      <color attach="background" args={['#030712']} />
      <fog attach="fog" args={['#030712', 20, 40]} />
      <Scene view={view} />
      {import.meta.env.DEV && <Stats />}
    </Canvas>
  )
}
