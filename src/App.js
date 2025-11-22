import Card from "./components/Card"
import { useState } from "react"
import './App.css'
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Products from "./components/Products.jsx"
import { Route, Routes, Router } from "react-router"
import NotFound from "./components/NotFound"

const App = () => {
  const [error, setError] = useState("")

    return (
      <div className="wrapper">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/products" element={<Products/>} />

            <Route path="*" element={<NotFound/>} />
          </Routes>
      </div>
  )
}

export default App

// Conditional Rendering
// Routing
// Redux setup
// Api Integration
