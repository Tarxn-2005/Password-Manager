import Navbar from './components/navbar'

function App() {
  return (
    <div className="min-h-screen bg-blue-500">
      <Navbar />

      <div className="flex items-center justify-center h-[80vh]">
        <h1 className="text-white text-4xl font-bold">
          Tailwind is Working 🚀
        </h1>
      </div>
    </div>
  )
}

export default App