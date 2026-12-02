import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { useState } from 'react';
import logoImg from '../../assets/Logo.png';

function Header() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState('');

  return (
    <header>
      <div className="header_container">
        <Link to="/">
          <img src={logoImg} alt="Creme Galáctico" className="logo" />
        </Link>

        <nav className="header_nav">
          <ul>
            <li>
              <Link to="/menu">Sabores</Link>
            </li>
            <li>
              <a href="#nossa-galaxia">Nossa galáxia</a>
            </li>
            <li>
              <a href="#lojas">Lojas</a>
            </li>
            <li>
              <a href="#cadastro">Cadastro</a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="header_explore_btn"
          onClick={() => navigate('/menu')}
        >
          Explorar sabores
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={16}
            height={16}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1={5} y1={12} x2={19} y2={12} />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>

        <button type="button" className="ice_cream">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M463.1 224C463.7 218.7 464 213.4 464 208C464 128.5 399.5 64 320 64C240.5 64 176 128.5 176 208C176 213.4 176.3 218.7 176.9 224L176 224C149.5 224 128 245.5 128 272C128 298.5 149.5 320 176 320L464 320C490.5 320 512 298.5 512 272C512 245.5 490.5 224 464 224L463.1 224zM192 368L297.2 593.5C301.3 602.3 310.2 608 320 608C329.8 608 338.6 602.3 342.8 593.5L448 368L192 368z" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;