import { useRef, useState } from 'react';
import './CadastroProdutos.css';

function CadastroProdutos() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [nomeArquivo, setNomeArquivo] = useState<string>('');

  function handleAreaClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setNomeArquivo(file.name);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert('Produto cadastrado com sucesso!');
  }

  return (
    <main>
      <section className="cadastro_section">
        <div className="cadastro_container">
          <div className="cadastro_visual">
            <div className="visual_content">
              <span className="cs_span">- CADASTRO DE PRODUTO</span>
              <h1>
                NOVO SABOR
                <br />
                NO <span className="h2_span">universo.</span>
              </h1>
              <p>
                Cadastre um novo produto e expanda a galáxia de sabores da Creme
                Galáctico.
              </p>
            </div>
            <div className="orb_decoration orb_1" />
            <div className="orb_decoration orb_2" />
            <div className="orb_decoration orb_3" />
          </div>

          <div className="cadastro_form_wrapper">
            <div className="form_header">
              <h2>Cadastrar Produto</h2>
              <p>Preencha os dados do novo sabor</p>
            </div>

            <form className="produto_form" onSubmit={handleSubmit}>
              <div className="form_group">
                <label htmlFor="nome">Nome do Produto</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  placeholder="Ex: Nebulosa de Morango"
                  required
                />
              </div>

              <div className="form_row">
                <div className="form_group">
                  <label htmlFor="preco">Preço por quilo (R$)</label>
                  <input
                    type="number"
                    id="preco"
                    name="preco"
                    placeholder="0,00"
                    step="0.01"
                    min={0}
                    required
                  />
                </div>

                <div className="form_group">
                  <label htmlFor="categoria">Categoria</label>
                  <select
                    id="categoria"
                    name="categoria"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Selecione
                    </option>
                    <option value="classicos">Clássicos Cósmicos</option>
                    <option value="especiais">Edição Especial</option>
                    <option value="sazonais">Sazonais</option>
                    <option value="premium">Premium Galáctico</option>
                  </select>
                </div>
              </div>

              <div className="form_group">
                <label htmlFor="descricao">Descrição Detalhada</label>
                <textarea
                  id="descricao"
                  name="descricao"
                  rows={5}
                  placeholder="Conte a história e os ingredientes deste sabor..."
                  required
                />
              </div>

              <div className="form_group">
                <label>Imagem do Produto</label>
                <div
                  className="upload_area"
                  id="uploadArea"
                  onClick={handleAreaClick}
                  style={{ cursor: 'pointer' }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    id="imagem"
                    name="imagem"
                    accept="image/*"
                    onChange={handleFileChange}
                    hidden
                  />
                  <div className="upload_content">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={32}
                      height={32}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1={12} y1={3} x2={12} y2={15} />
                    </svg>
                    {nomeArquivo ? (
                      <p>
                        Arquivo selecionado: <span>{nomeArquivo}</span>
                      </p>
                    ) : (
                      <p>
                        Arraste uma imagem ou <span>clique para selecionar</span>
                      </p>
                    )}
                    <small>PNG, JPG ou WEBP • Máx. 5MB</small>
                  </div>
                </div>
              </div>

              <div className="form_actions">
                <button type="button" className="btn_secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn_primary">
                  Cadastrar Produto
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1={5} y1={12} x2={19} y2={12} />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CadastroProdutos;