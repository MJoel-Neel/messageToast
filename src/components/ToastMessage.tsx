import type { Toast } from '../types/toast.types';
import type { ReactNode } from 'react';

// ============================================================
// Icônes SVG inline — évite une dépendance externe pour 4 SVGs
// ============================================================
const ICONS: Record<Toast['type'], ReactNode> = {
  success: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  ),
  error: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
    </svg>
  ),
  info: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
  ),
  warning: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  ),
};

// Mapping type → classes DaisyUI
const ALERT_CLASSES: Record<Toast['type'], string> = {
  success: 'alert-success',
  error: 'alert-error',
  info: 'alert-info',
  warning: 'alert-warning',
};

// ============================================================
// Props du composant
// ============================================================
interface ToastMessageProps {
  toast: Toast;
  onClose: (id: number) => void;
}

// ============================================================
// Composant ToastMessage
// Responsabilité unique : afficher un seul toast
// ============================================================
export function ToastMessage({ toast, onClose }: ToastMessageProps) {
  const { id, message, type } = toast;

  return (
    <div
      role="alert"
      className={`alert ${ALERT_CLASSES[type]} min-w-72 w-fit rounded-md shadow-md flex items-center gap-3`}
    >
      {/* Icône selon le type */}
      {ICONS[type]}

      {/* Message */}
      <span className="flex-1 text-sm font-medium">{message}</span>

      {/* Bouton de fermeture — toujours présent, mais INDISPENSABLE si persistent */}
      <button
        aria-label="Fermer la notification"
        className="btn btn-ghost btn-xs ml-2"
        onClick={() => onClose(id)}
      >
        ✕
      </button>
    </div>
  );
}
