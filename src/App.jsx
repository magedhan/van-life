import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/Vans" element={<Vans />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
