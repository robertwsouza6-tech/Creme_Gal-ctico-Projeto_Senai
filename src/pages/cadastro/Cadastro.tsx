import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Cadastro.css';

interface NovoProduto {
  nome: string;
  preco: string;
  categoria: string;
  descricao: string;
  estoque: string;
}

function Cadastro() {
  const [formData, setFormData] = useState<NovoProduto>({
    nome: '',
    preco: '',
    categoria: '',
    descricao: '',
    estoque: '',
  });
  const [previewImagem, setPreviewImagem] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleImagemChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const urlTemporaria = URL.createObjectURL(file);
      setPreviewImagem(urlTemporaria);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    console.log('Produto cadastrado:', formData);
    alert(`Produto "${formData.nome}" cadastrado com sucesso!`);

    // Limpa os campos após salvar
    setFormData({
      nome: '',
      preco: '',
      categoria: '',
      descricao: '',
      estoque: '',
    });
    setPreviewImagem(null);
    e.currentTarget.reset();
  }

  return (
    <main>
      <section className="register_section">
        <div className="register_container">
          <div className="register_header">
            <Link to="/" className="back_button" title="Voltar para o início">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1={19} y1={12} x2={5} y2={12} />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </Link>
            <div>
              <span className="cs_span">- GESTÃO GALÁCTICA</span>
              <h2>
                CADASTRAR <span className="h2_span">produto</span>
              </h2>
              <p>Preencha as informações do produto abaixo.</p>
            </div>
          </div>

          <form className="form_card" onSubmit={handleSubmit}>
            <div className="form_group">
              <label htmlFor="nome_produto">Nome do produto</label>
              <input
                type="text"
                id="nome_produto"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: Chocolate Cósmico"
                required
              />
            </div>

            <div className="form_row">
              <div className="form_group">
                <label htmlFor="preco_produto">Preço (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  id="preco_produto"
                  name="preco"
                  value={formData.preco}
                  onChange={handleChange}
                  placeholder="Ex: 15.00"
                  required
                />
              </div>

              <div className="form_group">
                <label htmlFor="categoria_produto">Categoria</label>
                <select
                  id="categoria_produto"
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Selecione uma categoria
                  </option>
                  <option value="massa">🍦 Massa</option>
                  <option value="sundae">🍨 Sundae</option>
                  <option value="milkshake">🥤 Milk-shake</option>
                  <option value="acai">💜 Açaí</option>
                  <option value="picole">🍭 Picolés</option>
                </select>
              </div>
            </div>

            <div className="form_group">
              <label htmlFor="descricao_produto">Descrição</label>
              <textarea
                id="descricao_produto"
                name="descricao"
                rows={3}
                value={formData.descricao}
                onChange={handleChange}
                placeholder="Conte um pouco sobre o produto..."
                required
              />
            </div>

            <div className="form_row">
              <div className="form_group">
                <label htmlFor="imagem_produto">Imagem do produto</label>
                <input
                  type="file"
                  id="imagem_produto"
                  name="imagem_produto"
                  accept="image/*"
                  className="file_input"
                  onChange={handleImagemChange}
                  required
                />
                {previewImagem && (
                  <img
                    src={previewImagem}
                    alt="Pré-visualização do produto"
                    style={{
                      marginTop: '10px',
                      width: '100px',
                      height: '100px',
                      objectFit: 'cover',
                      borderRadius: '10px',
                    }}
                  />
                )}
              </div>

              <div className="form_group">
                <label htmlFor="estoque_produto">Quantidade em estoque</label>
                <input
                  type="number"
                  min={0}
                  id="estoque_produto"
                  name="estoque"
                  value={formData.estoque}
                  onChange={handleChange}
                  placeholder="Ex: 10"
                  required
                />
              </div>
            </div>

            <button type="submit" className="submit_btn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Salvar Produto
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Cadastro;