import {
  createFileRoute,
  Outlet,
  Link,
  useChildMatches,
} from '@tanstack/react-router'
import { Suspense, lazy } from 'react'
import type { CameraView } from '#/components/SceneCamera'

const SceneCanvas = lazy(() => import('#/components/SceneCanvas'))

export const CAMERA_VIEWS = {
  overview: {
    position: [8, 6, 10] as [number, number, number],
    target: [0, 0, 0] as [number, number, number],
  },
  top: {
    position: [0, 18, 0] as [number, number, number],
    target: [0, 0, 0] as [number, number, number],
  },
} satisfies Record<string, CameraView>

export type ViewKey = keyof typeof CAMERA_VIEWS

export const Route = createFileRoute('/_index')({ component: App })

export function ViewOverlay() {
  const views = [
    { to: '/', label: 'Overview' },
    { to: '/top', label: 'Top' },
  ] as const

  return (
    <>
      <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-2">
        <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">
          Camera
        </span>
        {views.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all
                       bg-gray-900/80 backdrop-blur border border-gray-700
                       text-gray-400 hover:text-white hover:border-indigo-500
                       [&.active]:bg-indigo-600/20 [&.active]:border-indigo-500 [&.active]:text-white"
          >
            {label}
          </Link>
        ))}
      </div>
    </>
  )
}

function App() {
  const childMatches = useChildMatches()
  const activeViewKey = (childMatches[0]?.staticData?.viewKey ??
    'overview') as ViewKey
  const view = CAMERA_VIEWS[activeViewKey]

  return (
    <main className="flex flex-col min-h-screen">
      <div className="flex-1 relative">
        <Suspense
          fallback={
            <div className="absolute inset-0 flex items-center justify-center text-gray-600">
              Loading...
            </div>
          }
        >
          <SceneCanvas view={view} />
        </Suspense>
        <Outlet />
      </div>
    </main>
  )
}
