import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './documents/Header'
import Footer from './documents/Footer'
import Generos from './pages/Generos'
import Plataformas from './pages/Plataformas'
import Juegos from './pages/Juegos'

const App = () => {
  return (
    <BrowserRouter>
        <div className='app'>
          <Header/>
            <Routes>
              <Route path="/generos" element={<Generos />} />
              <Route path="/plataformas" element={<Plataformas />} />
              <Route path="/juegos" element={<Juegos />} />
            </Routes>

          <Footer/>
        </div>
    </BrowserRouter>
  )
}

export default App