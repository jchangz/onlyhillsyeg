import { createFileRoute } from '@tanstack/react-router'
import { ViewOverlay } from '../_index'

export const Route = createFileRoute('/_index/')({
  staticData: { viewKey: 'overview' },
  component: RouteComponent,
})

function RouteComponent() {
  return <ViewOverlay />
}
