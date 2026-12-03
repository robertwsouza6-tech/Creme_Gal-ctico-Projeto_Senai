import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cadastro.css';

interface DadosCliente {
  nome: string;
  email: string;
  telefone: string;
  dataNascimento: string;
  senha: string;
  confirmarSenha: string;
}

function Cadastro() {
  const navigate = useNavigate();
  const [modo, setModo] = useState<'login' | 'cadastro'>('login');

  const [formData, setFormData] = useState<DadosCliente>({
    nome: '',
    email: '',
    telefone: '',
    dataNascimento: '',
    senha: '',
    confirmarSenha: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function alternarModo(novoModo: 'login' | 'cadastro') {
    setModo(novoModo);
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      dataNascimento: '',
      senha: '',
      confirmarSenha: '',
    });
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    if (modo === 'login') {
      console.log('Login realizado:', {
        email: formData.email,
        senha: formData.senha,
      });
      alert(`Bem-vindo(a) de volta, ${formData.email}!`);
      navigate('/');
      return;
    }

    if (formData.senha !== formData.confirmarSenha) {
      alert('As senhas não coincidem. Verifique e tente novamente.');
      return;
    }

    console.log('Cliente cadastrado:', formData);
    alert(`Conta criada com sucesso! Bem-vindo(a) à galáxia, ${formData.nome}!`);
    alternarModo('login');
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
              <span className="cs_span">- CLUBE DE VIAJANTES</span>
              <h2>
                {modo === 'login' ? (
                  <>
                    ACESSAR <span className="h2_span">órbita.</span>
                  </>
                ) : (
                  <>
                    CRIAR <span className="h2_span">conta.</span>
                  </>
                )}
              </h2>
              <p>
                {modo === 'login'
                  ? 'Entre com seu e-mail e senha para acompanhar seus pedidos.'
                  : 'Preencha seus dados pessoais para ganhar vantagens cósmicas.'}
              </p>
            </div>
          </div>

          <div className="form_card">
            {/* Abas de alternância entre Login e Cadastro */}
            <div className="auth_tabs">
              <button
                type="button"
                className={`auth_tab ${modo === 'login' ? 'active' : ''}`}
                onClick={() => alternarModo('login')}
              >
                Entrar
              </button>
              <button
                type="button"
                className={`auth_tab ${modo === 'cadastro' ? 'active' : ''}`}
                onClick={() => alternarModo('cadastro')}
              >
                Criar Conta
              </button>
            </div>

            <form className="auth_form" onSubmit={handleSubmit}>
              {modo === 'cadastro' && (
                <div className="form_group">
                  <label htmlFor="nome_cliente">Nome completo</label>
                  <input
                    type="text"
                    id="nome_cliente"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Ex: Mariana Costa"
                    required
                  />
                </div>
              )}

              <div className="form_group">
                <label htmlFor="email_cliente">E-mail</label>
                <input
                  type="email"
                  id="email_cliente"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seuemail@exemplo.com"
                  required
                />
              </div>

              {modo === 'cadastro' && (
                <div className="form_row">
                  <div className="form_group">
                    <label htmlFor="telefone_cliente">Telefone / WhatsApp</label>
                    <input
                      type="tel"
                      id="telefone_cliente"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleChange}
                      placeholder="(11) 99999-9999"
                      required
                    />
                  </div>

                  <div className="form_group">
                    <label htmlFor="nascimento_cliente">Data de nascimento</label>
                    <input
                      type="date"
                      id="nascimento_cliente"
                      name="dataNascimento"
                      value={formData.dataNascimento}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              )}

              <div className={modo === 'cadastro' ? 'form_row' : 'form_group'}>
                <div className="form_group">
                  <label htmlFor="senha_cliente">Senha</label>
                  <input
                    type="password"
                    id="senha_cliente"
                    name="senha"
                    value={formData.senha}
                    onChange={handleChange}
                    placeholder="Mínimo 6 caracteres"
                    minLength={6}
                    required
                  />
                </div>

                {modo === 'cadastro' && (
                  <div className="form_group">
                    <label htmlFor="confirmar_senha">Confirmar senha</label>
                    <input
                      type="password"
                      id="confirmar_senha"
                      name="confirmarSenha"
                      value={formData.confirmarSenha}
                      onChange={handleChange}
                      placeholder="Repita sua senha"
                      minLength={6}
                      required
                    />
                  </div>
                )}
              </div>

              <button type="submit" className="submit_btn">
                {modo === 'login' ? (
                  <>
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
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                      <polyline points="10 17 15 12 10 7" />
                      <line x1="15" y1="12" x2="3" y2="12" />
                    </svg>
                    Entrar na Conta
                  </>
                ) : (
                  <>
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
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="8.5" cy="7" r="4" />
                      <line x1="20" y1="8" x2="20" y2="14" />
                      <line x1="23" y1="11" x2="17" y2="11" />
                    </svg>
                    Concluir Cadastro
                  </>
                )}
              </button>

              <p className="auth_switch_text">
                {modo === 'login' ? (
                  <>
                    Ainda não tem conta?{' '}
                    <button
                      type="button"
                      className="auth_link_btn"
                      onClick={() => alternarModo('cadastro')}
                    >
                      Cadastre-se agora
                    </button>
                  </>
                ) : (
                  <>
                    Já possui cadastro?{' '}
                    <button
                      type="button"
                      className="auth_link_btn"
                      onClick={() => alternarModo('login')}
                    >
                      Fazer login
                    </button>
                  </>
                )}
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Cadastro;