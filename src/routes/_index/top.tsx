import { createFileRoute } from '@tanstack/react-router'
import { ViewOverlay } from '../_index'

export const Route = createFileRoute('/_index/top')({
  staticData: { viewKey: 'top' },
  component: RouteComponent,
})

function RouteComponent() {
  return <ViewOverlay />
}
