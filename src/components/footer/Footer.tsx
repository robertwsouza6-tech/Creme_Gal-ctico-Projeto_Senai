import './Footer.css';
import logoImg from '../../assets/Logo.png';

function Footer() {
    return (
        <footer>
            <div className="footer_banner3">
                <img src={logoImg} alt="" />
                <span>
                    Sorvetes artesanais para terráqueos curiosos <br />
                    <span>© 2025 Creme Galáctico</span>
                </span>
                <nav className="box_info3">
                    <a href="https://instagram.com">Instagram</a>
                    <a href="https://tiktok.com">Tik Tok</a>
                    <a href="https://wa.me">Contatos</a>
                </nav>
            </div>
        </footer>
    )
}

export default Footer;
