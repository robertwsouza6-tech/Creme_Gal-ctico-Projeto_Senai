import { Routes, Route, Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProdutosProvider } from './context/ProdutosContext';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import PaginaInicial from './pages/paginaInicial/PaginaInicial';
import Menu from './pages/menu/Menu';
import CadastroProdutos from './pages/cadastroProdutos/CadastroProdutos';
import Cadastro from './pages/cadastro/Cadastro';
import PenultimaPagina from './pages/penultimaPagina/PenultimaPagina';
import UltimaPagina from './pages/ultimaPagina/UltimaPagina';

function RotaAdmin({ children }: { children: ReactNode }) {
  const { isAdmin } = useAuth();
  return isAdmin ? <>{children}</> : <Navigate to="/cadastro" replace />;
}

function App() {
  return (
    <AuthProvider>
      <ProdutosProvider>
        <Header />
        <Routes>
          <Route path="/" element={<PaginaInicial />} />
          <Route path="/menu" element={<Menu />} />
          <Route
            path="/cadastroProdutos"
            element={
              <RotaAdmin>
                <CadastroProdutos />
              </RotaAdmin>
            }
          />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/penultimaPagina" element={<PenultimaPagina />} />
          <Route path="/ultimaPagina" element={<UltimaPagina />} />
        </Routes>
        <Footer />
      </ProdutosProvider>
    </AuthProvider>
  );
}

export default App;