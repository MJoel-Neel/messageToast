// ============================================================
// Composant de démo — utilise le hook useToast
// Plus besoin de useContext(toastContext) directement !
// ============================================================
import { useToast } from '../context/ToastContext';

export function MyButton() {
  // Le hook encapsule useContext + la vérification d'erreur
  const toast = useToast();

  return (
    <div className="w-9/10 m-auto flex flex-wrap gap-5 items-center place-content-center h-screen">
      <button className="btn btn-primary"
        onClick={() => toast.success({ message: 'Opération réussie !' })}>
        Succès
      </button>

      <button className="btn btn-secondary"
        onClick={() => toast.info({ message: 'Information importante.' })}>
        Info
      </button>

      <button className="btn btn-accent"
        onClick={() => toast.success({ message: 'Accent succès !', duration: 2 })}>
        Succès rapide (2s)
      </button>

      <button className="btn btn-error"
        onClick={() => toast.error({ message: 'Une erreur est survenue.', duration: 6 })}>
        Erreur (6s)
      </button>

      <button className="btn btn-warning"
        onClick={() => toast.warning({ message: 'Attention, action irréversible !', persistent: true })}>
        Warning persistant
      </button>

      <button className="btn btn-info"
        onClick={() => toast.error({ message: 'Erreur persistante.', persistent: true })}>
        Erreur persistante
      </button>

      <button className="btn"
        onClick={() => toast.info({ message: 'Toast court.', duration: 2 })}>
        Court (2s)
      </button>
    </div>
  );
}
