import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/categories/new')({
  component: () => {
    // Placeholder — will be filled with full category create form
    return <div>Create Category Page</div>
  },
})
