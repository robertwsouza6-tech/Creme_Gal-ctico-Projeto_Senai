import { useState, useEffect, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import './UltimaPagina.css';
import Estrela from '../../assets/Code_Generated_Image - Editado.png';
import Seta from '../../assets/circle-arrow-right-solid-full.svg';

interface Depoimento {
  id: number;
  nota: number;
  texto: string;
  autor: string;
  detalhe: string;
}

const DEPOIMENTOS_INICIAIS: Depoimento[] = [
  {
    id: 1,
    nota: 5,
    texto:
      '"O Órbita de Pistache mudou tudo o que eu conhecia sobre sorvete artesanal. Textura impecável e sabor marcante!"',
    autor: 'Mariana Costa',
    detalhe: 'Pediu: Pistache de Andrômeda',
  },
  {
    id: 2,
    nota: 5,
    texto:
      '"A loja parece uma pequena nave espacial e o atendimento é fora de série. O Sundae Buraco Negro virou vício."',
    autor: 'Lucas Andrade',
    detalhe: 'Pediu: Sundae Buraco Negro',
  },
  {
    id: 3,
    nota: 5,
    texto:
      '"Ingredientes de verdade e combinações que você não encontra em nenhum outro lugar de São Paulo."',
    autor: 'Beatriz Oliveira',
    detalhe: 'Pediu: Milk-shake Via Láctea',
  },
];

const SABORES_OPCOES = [
  'Baunilha Estelar',
  'Chocolate Buraco Negro',
  'Morango Supernova',
  'Pistache de Andrômeda',
  'Sundae Buraco Negro',
  'Sundae Supernova',
  'Sundae Órbita Dourada',
  'Sundae Pistache Lunar',
  'Milk-shake Via Láctea',
  'Milk-shake Astronauta',
  'Açaí Galáxia',
  'Picolé Aurora',
];

function UltimaPagina() {
  const [depoimentos, setDepoimentos] = useState<Depoimento[]>(() => {
    const salvos = localStorage.getItem('depoimentos_creme_galactico');
    return salvos ? JSON.parse(salvos) : DEPOIMENTOS_INICIAIS;
  });

  const [autor, setAutor] = useState('');
  const [sabor, setSabor] = useState(SABORES_OPCOES[0]);
  const [texto, setTexto] = useState('');
  const [nota, setNota] = useState(5);
  const [notaHover, setNotaHover] = useState(0);
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    localStorage.setItem('depoimentos_creme_galactico', JSON.stringify(depoimentos));
  }, [depoimentos]);

  function handleEnviarAvaliacao(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!autor.trim() || !texto.trim()) return;

    const novoDepoimento: Depoimento = {
      id: Date.now(),
      nota,
      texto: `"${texto.trim()}"`,
      autor: autor.trim(),
      detalhe: `Pediu: ${sabor}`,
    };

    setDepoimentos([novoDepoimento, ...depoimentos]);
    setAutor('');
    setTexto('');
    setNota(5);
    setEnviado(true);

    setTimeout(() => setEnviado(false), 4000);
  }

  function renderizarEstrelas(quantidade: number) {
    return '★'.repeat(quantidade) + '☆'.repeat(5 - quantidade);
  }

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
            <div>
              <span>De 5 estrelas</span>
              <small>+ {2400 + (depoimentos.length - DEPOIMENTOS_INICIAIS.length)} viajantes felizes</small>
            </div>
          </div>
        </div>

        <div className="depoimentos_grid">
          {depoimentos.map((item) => (
            <div className="card_depoimento" key={item.id}>
              <p className="estrelas">{renderizarEstrelas(item.nota)}</p>
              <p className="depoimento_texto">{item.texto}</p>
              <div className="autor">
                <strong>{item.autor}</strong>
                <span>{item.detalhe}</span>
              </div>
            </div>
          ))}
        </div>

        {/* --- Formulário para Deixar Avaliação --- */}
        <div className="avaliar_container">
          <div className="avaliar_header">
            <span className="cs_span">- DEIXE SEU REGISTRO</span>
            <h3>Já experimentou? Conte como foi sua viagem</h3>
          </div>

          <form className="avaliar_form" onSubmit={handleEnviarAvaliacao}>
            <div className="avaliar_estrelas_box">
              <label>Sua nota:</label>
              <div className="estrelas_interativas">
                {[1, 2, 3, 4, 5].map((estrelaValor) => (
                  <button
                    key={estrelaValor}
                    type="button"
                    className={`estrela_btn ${
                      estrelaValor <= (notaHover || nota) ? 'ativa' : ''
                    }`}
                    onClick={() => setNota(estrelaValor)}
                    onMouseEnter={() => setNotaHover(estrelaValor)}
                    onMouseLeave={() => setNotaHover(0)}
                    aria-label={`Avaliar com ${estrelaValor} estrelas`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="avaliar_inputs_linha">
              <div className="avaliar_campo">
                <label htmlFor="nome_avaliador">Seu nome</label>
                <input
                  id="nome_avaliador"
                  type="text"
                  placeholder="Ex: João Silva"
                  value={autor}
                  onChange={(e) => setAutor(e.target.value)}
                  required
                />
              </div>

              <div className="avaliar_campo">
                <label htmlFor="sabor_avaliado">O que você pediu?</label>
                <select
                  id="sabor_avaliado"
                  value={sabor}
                  onChange={(e) => setSabor(e.target.value)}
                >
                  {SABORES_OPCOES.map((itemSabor) => (
                    <option key={itemSabor} value={itemSabor}>
                      {itemSabor}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="avaliar_campo">
              <label htmlFor="comentario_avaliador">Seu relato</label>
              <textarea
                id="comentario_avaliador"
                rows={3}
                placeholder="Conte o que achou do sabor, textura ou atendimento..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                required
              />
            </div>

            <div className="avaliar_rodape">
              <button type="submit" className="btn_publicar">
                Publicar avaliação
              </button>
              {enviado && (
                <span className="msg_sucesso">
                  ✨ Avaliação enviada para o diário de bordo!
                </span>
              )}
            </div>
          </form>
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