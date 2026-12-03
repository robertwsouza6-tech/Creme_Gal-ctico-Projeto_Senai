import { Link } from 'react-router-dom';
import './UltimaPagina.css';
import Estrela from '../../assets/Code_Generated_Image - Editado.png';
import Seta from '../../assets/circle-arrow-right-solid-full.svg';

interface Depoimento {
  id: number;
  estrelas: string;
  texto: string;
  autor: string;
  detalhe: string;
}

const DEPOIMENTOS: Depoimento[] = [
  {
    id: 1,
    estrelas: '★★★★★',
    texto:
      '"O Órbita de Pistache mudou tudo o que eu conhecia sobre sorvete artesanal. Textura impecável e sabor marcante!"',
    autor: 'Mariana Costa',
    detalhe: 'Pediu: Pistache de Andrômeda',
  },
  {
    id: 2,
    estrelas: '★★★★★',
    texto:
      '"A loja parece uma pequena nave espacial e o atendimento é fora de série. O Sundae Buraco Negro virou vício."',
    autor: 'Lucas Andrade',
    detalhe: 'Pediu: Sundae Buraco Negro',
  },
  {
    id: 3,
    estrelas: '★★★★★',
    texto:
      '"Ingredientes de verdade e combinações que você não encontra em nenhum outro lugar de São Paulo."',
    autor: 'Beatriz Oliveira',
    detalhe: 'Pediu: Milk-shake Via Láctea',
  },
];

function UltimaPagina() {
  return (
    <main>
      <section className="box_text4">
        <div className="text4">
          <p className="cs_span">- DIÁRIO DE BORDO</p>
          <h2>
            Relatos de quem <br />
            já saiu da <span className="h2_span">órbita.</span>
          </h2>
        </div>
      </section>

      <section className="box_comentarios">
        <div className="box_text">
          <div className="number4">
            <b>4,9</b>
            <span>De 5 estrelas</span>
            <small>+ 2.400 viajantes felizes</small>
          </div>
        </div>

        <div className="depoimentos_grid">
          {DEPOIMENTOS.map((item) => (
            <div className="card_depoimento" key={item.id}>
              <p className="estrelas">{item.estrelas}</p>
              <p className="depoimento_texto">{item.texto}</p>
              <div className="autor">
                <strong>{item.autor}</strong>
                <span>{item.detalhe}</span>
              </div>
            </div>
          ))}
        </div>

        <hr />

        <div className="final">
          <div className="final_info">
            <img src={Estrela} alt="Estrela galáctica" className="final_estrela" />
            <p>Histórias reais, sabores de outro mundo</p>
          </div>

          <Link to="/menu" className="btn_descobrir">
            <span>Descobrir meu sabor</span>
            <img src={Seta} alt="" width={18} height={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default UltimaPagina;