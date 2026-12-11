import { Button } from "@/components/ui/button"
import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import GenerateContent from "./pages/GenerateContent"
function App() {
  return (
    <Routes>
      <Route path="/login" element ={<Login />} />
      <Route path="/register" element ={<Register />} />
      <Route path="/" element ={<Dashboard />} />
      <Route path="/generate-content" element ={<GenerateContent />} />
    </Routes>

  )
}

export default App