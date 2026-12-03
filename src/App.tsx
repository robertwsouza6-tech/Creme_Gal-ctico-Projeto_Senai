import { Routes, Route } from 'react-router-dom';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import PaginaInicial from './pages/paginaInicial/PaginaInicial';
import Menu from './pages/menu/Menu';
import CadastroProdutos from './pages/cadastroProdutos/CadastroProdutos';
import Cadastro from './pages/cadastro/Cadastro';
import PenultimaPagina from './pages/penultimaPagina/PenultimaPagina';
import UltimaPagina from './pages/ultimaPagina/UltimaPagina';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cadastroProdutos" element={<CadastroProdutos />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/penultimaPagina" element={<PenultimaPagina />} />
        <Route path="/ultimaPagina" element={<UltimaPagina />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;