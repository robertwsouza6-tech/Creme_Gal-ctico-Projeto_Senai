import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import './Notificacao.css';

type TipoNotificacao = 'sucesso' | 'aviso' | 'erro';

interface ToastItem {
  id: number;
  mensagem: string;
  tipo: TipoNotificacao;
}

interface ConfirmacaoModal {
  titulo: string;
  mensagem: string;
  onConfirmar: () => void;
}

interface NotificacaoContextType {
  notificar: (mensagem: string, tipo?: TipoNotificacao) => void;
  confirmarAcao: (
    mensagem: string,
    onConfirmar: () => void,
    titulo?: string
  ) => void;
}

const NotificacaoContext = createContext<NotificacaoContextType | undefined>(
  undefined
);

export function NotificacaoProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [modalConfirmacao, setModalConfirmacao] =
    useState<ConfirmacaoModal | null>(null);

  const removerToast = useCallback((id: number) => {
    setToasts((anteriores) => anteriores.filter((t) => t.id !== id));
  }, []);

  const notificar = useCallback(
    (mensagem: string, tipo: TipoNotificacao = 'sucesso') => {
      const id = Date.now() + Math.random();
      setToasts((anteriores) => [...anteriores, { id, mensagem, tipo }]);

      setTimeout(() => {
        removerToast(id);
      }, 4000);
    },
    [removerToast]
  );

  const confirmarAcao = useCallback(
    (
      mensagem: string,
      onConfirmar: () => void,
      titulo = 'Confirmar missão'
    ) => {
      setModalConfirmacao({ titulo, mensagem, onConfirmar });
    },
    []
  );

  function handleConfirmarModal() {
    if (modalConfirmacao) {
      modalConfirmacao.onConfirmar();
      setModalConfirmacao(null);
    }
  }

  return (
    <NotificacaoContext.Provider value={{ notificar, confirmarAcao }}>
      {children}

      {/* Pilha de Notificações Flutuantes (substitui o alert) */}
      <div className="galactico_toast_container" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`galactico_toast ${toast.tipo}`}
            role="status"
          >
            <span className="toast_icone">
              {toast.tipo === 'sucesso'
                ? '✦'
                : toast.tipo === 'erro'
                  ? '✕'
                  : '⚡'}
            </span>
            <p>{toast.mensagem}</p>
            <button
              type="button"
              className="toast_fechar"
              onClick={() => removerToast(toast.id)}
              aria-label="Fechar aviso"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Modal de Confirmação (substitui o window.confirm) */}
      {modalConfirmacao && (
        <div
          className="galactico_modal_overlay"
          onClick={() => setModalConfirmacao(null)}
        >
          <div
            className="galactico_modal_card"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="modal_tag">- CENTRAL DE COMANDO</span>
            <h3>{modalConfirmacao.titulo}</h3>
            <p>{modalConfirmacao.mensagem}</p>

            <div className="modal_acoes">
              <button
                type="button"
                className="btn_modal_cancelar"
                onClick={() => setModalConfirmacao(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn_modal_confirmar"
                onClick={handleConfirmarModal}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </NotificacaoContext.Provider>
  );
}

export function useNotificacao() {
  const context = useContext(NotificacaoContext);
  if (!context) {
    throw new Error(
      'useNotificacao deve ser usado dentro de um NotificacaoProvider'
    );
  }
  return context;
}