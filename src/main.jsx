import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Home } from './components/pages/Home'
import { Aboutus } from './components/pages/Aboutus'
import { Services } from './components/pages/Services'
import { Properties } from './components/pages/Properties'
import { Contactus } from './components/pages/Contactus'
import { BrowserRouter, Route, Routes } from 'react-router'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about-us" element={<Aboutus/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/properties" element={<Properties/>}/>
      <Route path="/contact-us" element={<Contactus/>}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
