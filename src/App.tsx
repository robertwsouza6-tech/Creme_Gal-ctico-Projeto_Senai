import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<ListaProdutos />} />
        <Route path="/detalheProduto/:id" element={<DetProduto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admProdutos" element={<AdmProdutos />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
