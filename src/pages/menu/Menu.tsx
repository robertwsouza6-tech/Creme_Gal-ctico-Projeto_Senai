import { useAuth } from '../../context/AuthContext';
import { useProdutos } from '../../context/ProdutosContext';
import './Menu.css';

function Menu() {
  const { isAdmin } = useAuth();
  const { categorias, removerProduto } = useProdutos();

  function handleRemover(
    categoriaId: string,
    produtoId: number,
    nomeProduto: string
  ) {
    const confirmar = window.confirm(
      `Deseja realmente remover "${nomeProduto}" do cardápio?`
    );
    if (confirmar) {
      removerProduto(categoriaId, produtoId);
    }
  }

  return (
    <main className="menu_section">
      <div className="menu_container">
        <div className="menu_hero">
          <span className="cs_span">- CONSTELAÇÃO DE SABORES</span>
          <h2>
            ESCOLHA O SEU <br /> <span className="h2_span">destino</span>
          </h2>
          <p>
            Receitas autorais criadas para surpreender até os paladares mais
            aventureiros. <br /> Cada colherada é uma nova descoberta.
          </p>
        </div>

        <div className="card_container">
          {categorias.map((categoria) => (
            <div className="category" key={categoria.id}>
              <div className="card_category">
                <h2>{categoria.titulo}</h2>
                <span>{categoria.subtitulo}</span>
              </div>

              <div className="cards">
                {categoria.itens.map((produto) => (
                  <div className="card" key={produto.id}>
                    {isAdmin && (
                      <button
                        type="button"
                        className="btn_remover_produto"
                        onClick={() =>
                          handleRemover(categoria.id, produto.id, produto.nome)
                        }
                        title={`Remover ${produto.nome}`}
                      >
                        Remover
                      </button>
                    )}

                    <img
                      src={produto.imagem}
                      alt={produto.alt}
                      className="card_bg_img"
                    />
                    <div className="card_content">
                      <h3>{produto.nome}</h3>
                      <p>{produto.descricao}</p>
                      <div className="card_price">
                        <strong>{produto.preco}</strong>
                        <button type="button">+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Menu;