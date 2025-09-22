import './App.css'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            EquiFuel Pro
          </h1>
          <p className="text-xl text-gray-600">
            Professional equine sports nutrition management
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
