import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

import Project1 from './components/4.Project/Project1'
import Project2 from './components/4.Project/Project2'
import Project3 from './components/4.Project/Project3'
import './style.css'


const rootElement = document.getElementById("app");

if (!rootElement) {
  throw new Error('Root element with id "app" was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/project1" element={<Project1 />} />
        <Route path="/project2" element={<Project2 />} />
        <Route path="/project3" element={<Project3 />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
