import { motion } from 'framer-motion';
import type { Toast } from '../types/toast.types';

interface ToastMessageProps {
  toast: Toast;
  onDismiss: (id: string) => void;
  onPause: (id: string) => void;
  onResume: (id: string) => void;
}

// On utilise des couleurs douces avec opacité (ex: /10) et une bordure colorée
const TOAST_STYLES: Record<Toast['type'], string> = {
  success: 'bg-success/10 border-success/30 text-success-content',
  error: 'bg-error/10 border-error/30 text-error-content',
  warning: 'bg-warning/10 border-warning/30 text-warning-content',
  info: 'bg-info/10 border-info/30 text-info-content',
};

const ICONS: Record<Toast['type'], string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
};

export function ToastMessage({ toast, onDismiss, onPause, onResume }: ToastMessageProps) {
  const isError = toast.type === 'error';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, type: 'spring', bounce: 0.3 }}
      className={`flex items-center gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md
                  w-[calc(100vw-2rem)] max-w-sm sm:w-auto sm:max-w-sm
                  pointer-events-auto bg-base-100/90
                  ${TOAST_STYLES[toast.type]}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      onMouseEnter={() => onPause(toast.id)}
      onMouseLeave={() => onResume(toast.id)}
    >
      {/* Icône */}
      <div className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full font-bold text-sm bg-current/20">
        <span className="opacity-80">{ICONS[toast.type]}</span>
      </div>

      {/* Message */}
      <span className="flex-1 text-sm font-medium break-words text-base-content">
        {toast.message}
      </span>

      {/* Action (ex: Annuler) */}
      {toast.action && (
        <button
          type="button"
          className="btn btn-xs btn-ghost font-bold uppercase tracking-wider"
          onClick={() => {
            toast.action?.onClick();
            onDismiss(toast.id);
          }}
        >
          {toast.action.label}
        </button>
      )}

      {/* Bouton Fermer */}
      <button
        type="button"
        className="btn btn-xs btn-circle btn-ghost opacity-50 hover:opacity-100"
        onClick={() => onDismiss(toast.id)}
        aria-label="Fermer la notification"
      >
        ✕
      </button>
    </motion.div>
  );
}