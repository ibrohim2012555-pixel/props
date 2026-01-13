import { createFileRoute } from '@tanstack/react-router'
import { EmployeeContent } from '@/components/EmployeeContent'
import { Header } from '@/components/Header'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div>
      <Header />
      <EmployeeContent />
    </div>
  )
}
