import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import PaginaInicial from './pages/paginaInicial/PaginaInicial';
import Menu from './pages/menu/Menu'
import CadastroProdutos from './pages/cadastroProdutos/CadastroProdutos';
import Cadastro from './pages/cadastro/Cadastro';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cadastroProdutos" element={<CadastroProdutos />} />
        <Route path="/cadastro" element={<Cadastro />} />
        {/* <Route path="" element={</>}/> */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;