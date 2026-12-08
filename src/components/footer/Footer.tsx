import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Footer.css';
import logoImg from '../../assets/Logo.png';

function Footer() {
  const { isAdmin, usuarioLogado, sair } = useAuth();
  const navigate = useNavigate();

  function handleSairAdmin() {
    sair();
    navigate('/menu');
  }

  return (
    <footer>
      {isAdmin && (
        <div className="footer_admin_bar">
          <div className="footer_admin_status">
            <span className="admin_dot" />
            <span>
              Modo Administrador: <strong>{usuarioLogado}</strong>
            </span>
          </div>

          <div className="footer_admin_actions">
            <Link to="/cadastroProdutos" className="btn_footer_admin">
              Cadastrar produtos
            </Link>
            <button
              type="button"
              className="btn_footer_sair"
              onClick={handleSairAdmin}
            >
              Sair do Admin
            </button>
          </div>
        </div>
      )}

      <div className="footer_banner3">
        <img src={logoImg} alt="Creme Galáctico" />
        <span>
          Sorvetes artesanais para terráqueos curiosos <br />
          <span>© 2025 Creme Galáctico</span>
        </span>
        <nav className="box_info3">
          {isAdmin && (
            <Link to="/cadastroProdutos" className="footer_admin_navlink">
              Cadastrar produtos
            </Link>
          )}
          <a href="https://instagram.com">Instagram</a>
          <a href="https://tiktok.com">Tik Tok</a>
          <a href="https://wa.me">Contatos</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;