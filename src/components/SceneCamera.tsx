import { useEffect, useRef } from 'react'
import { CameraControls } from '@react-three/drei'
import type CameraControlsImpl from 'camera-controls'

export type CameraView = {
  position: [number, number, number]
  target?: [number, number, number]
}

type Props = {
  view: CameraView
}

export default function SceneCamera({ view }: Props) {
  const ref = useRef<CameraControlsImpl>(null!)

  useEffect(() => {
    if (!ref.current) return
    const [px, py, pz] = view.position
    const [tx, ty, tz] = view.target ?? [0, 0, 0]
    ref.current.setLookAt(px, py, pz, tx, ty, tz, true)
  }, [view.position.join(','), (view.target ?? []).join(',')])

  return (
    <CameraControls
      ref={ref}
      makeDefault
      dampingFactor={0.08}
      draggingDampingFactor={0.25}
    />
  )
}
