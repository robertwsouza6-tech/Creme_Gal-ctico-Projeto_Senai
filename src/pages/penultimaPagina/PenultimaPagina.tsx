import { useNavigate } from 'react-router-dom';
import './PenultimaPagina.css';
import Estrela from '../../assets/Code_Generated_Image - Editado.png';
import Seta from '../../assets/circle-arrow-right-solid-full.svg';

function PenultimaPagina() {
  const navigate = useNavigate();

  return (
    <section className="container3">
      <div className="info_container3">
        <div className="box3">
          <img
            className="img3"
            src={Estrela}
            alt="Ilustração estrela galáctica"
          />

          <p className="p1">- PRÓXIMA PARADA</p>

          <h2>
            Venha provar o <span className="colorido">desconhecido.</span>
          </h2>

          <p className="p2">São Paulo · Pinheiros</p>
          <p className="p3">Terça a domingo, 12h — 22h</p>

          <button
            type="button"
            className="btn_avaliacoes"
            onClick={() => navigate('/ultimaPagina')}
          >
            <span>Avaliações</span>
            <img src={Seta} alt="" className="seta_icon" width={20} height={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default PenultimaPagina;