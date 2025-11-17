import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'  
import './index.css'
import Home from './pages/Home/Home.jsx'
import Login from './pages/Login/Login.jsx'
import Sports from './pages/Sports/Sports.jsx'
import Entertainment from './pages/Entertainment/Entertainment.jsx'
import Gaming from './pages/Gaming/Gaming.jsx'
import Music from './pages/Music/Music.jsx'
import News from './pages/News/News.jsx'
import Tech from './pages/Technology/Tech.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Sports' element={<Sports />} />
        <Route path='/Entertainment' element={<Entertainment />} />
        <Route path='/Gaming' element={<Gaming />} />
        <Route path='/Music' element={<Music />} />
        <Route path='/News' element={<News />} />
        <Route path='/Technology' element={<Tech />} />
      </Routes>
    </Router>
  </StrictMode>,
)
