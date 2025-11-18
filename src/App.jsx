import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar.jsx'
import Home from './Pages/Home.jsx'
import Footer from './Components/Footer.jsx'
import Cardsection from './Pages/Cardsection.jsx'


function App() {
 

  return (
    <>
      <Navbar />
      <Home />
<Cardsection/>
      <Footer />
    </>
  )
}

export default App
