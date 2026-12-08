import { createContext, useContext, useState, type ReactNode } from 'react';

export interface DadosPerfilUsuario {
  nome: string;
  email: string;
  telefone?: string;
  dataNascimento?: string;
  cep?: string;
  endereco?: string;
  numero?: string;
  bairro?: string;
  complemento?: string;
  aceiteTermos?: boolean;
}

interface AuthContextType {
  isAdmin: boolean;
  usuarioLogado: string | null;
  perfilUsuario: DadosPerfilUsuario | null;
  entrarComoUsuario: (
    nome: string,
    email: string,
    senha: string,
    dadosExtras?: Omit<DadosPerfilUsuario, 'nome' | 'email'>
  ) => boolean;
  sair: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'admin@cremegalactico.com';
const ADMIN_SENHA = 'admin123';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('cg_is_admin') === 'true';
  });

  const [usuarioLogado, setUsuarioLogado] = useState<string | null>(() => {
    return localStorage.getItem('cg_usuario');
  });

  const [perfilUsuario, setPerfilUsuario] = useState<DadosPerfilUsuario | null>(() => {
    const salvo = localStorage.getItem('cg_perfil');
    return salvo ? (JSON.parse(salvo) as DadosPerfilUsuario) : null;
  });

  function entrarComoUsuario(
    nome: string,
    email: string,
    senha: string,
    dadosExtras?: Omit<DadosPerfilUsuario, 'nome' | 'email'>
  ): boolean {
    const emailLimpo = email.trim().toLowerCase();
    const ehAdmin = emailLimpo === ADMIN_EMAIL && senha === ADMIN_SENHA;
    const nomeFinal = nome.trim() || (ehAdmin ? 'Administrador' : 'Visitante');

    const perfilAtualizado: DadosPerfilUsuario = {
      nome: nomeFinal,
      email: emailLimpo,
      ...dadosExtras,
    };

    setIsAdmin(ehAdmin);
    setUsuarioLogado(nomeFinal);
    setPerfilUsuario(perfilAtualizado);

    localStorage.setItem('cg_is_admin', String(ehAdmin));
    localStorage.setItem('cg_usuario', nomeFinal);
    localStorage.setItem('cg_perfil', JSON.stringify(perfilAtualizado));

    return ehAdmin;
  }

  function sair() {
    setIsAdmin(false);
    setUsuarioLogado(null);
    setPerfilUsuario(null);
    localStorage.removeItem('cg_is_admin');
    localStorage.removeItem('cg_usuario');
    localStorage.removeItem('cg_perfil');
  }

  return (
    <AuthContext.Provider
      value={{
        isAdmin,
        usuarioLogado,
        perfilUsuario,
        entrarComoUsuario,
        sair,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}