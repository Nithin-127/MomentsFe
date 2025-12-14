import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './componets/Header'
import Home from './componets/Home'
import Footer from './componets/Footer'

import About from './assets/pages/About'
import Reviews from './assets/pages/Reviews'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Home />
      <About />
      <Reviews />
      <Footer />
    </>
  )
}

export default App
