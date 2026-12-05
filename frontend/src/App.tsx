import { Workflow } from 'lucide-react'

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="rounded-xl bg-white p-10 text-center shadow-lg">
        <Workflow size={48} className="mx-auto mb-4 text-indigo-600" />

        <h1 className="text-4xl font-bold text-indigo-600">FlowForge</h1>

        <p className="mt-4 text-slate-600">
          Design, manage, and automate your workflows.
        </p>

        <button
          type="button"
          className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 text-white transition-colors hover:bg-indigo-700"
        >
          Get Started
        </button>
      </div>
    </div>
  )
}

export default App
