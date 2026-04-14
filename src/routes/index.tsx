import { createFileRoute } from '@tanstack/react-router'
import Quiz from '../components/Quiz'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Quiz />
    </div>
  )
}
