// ============================================================
// Types du système de toast
// ============================================================

/** Les 4 variantes visuelles d'un toast */
export type ToastType = 'success' | 'error' | 'info' | 'warning';

/** Structure interne d'un toast stocké dans le state */
export interface Toast {
  id: number;
  message: string;
  type: ToastType;
  /** Durée d'affichage en secondes (ignorée si persistent = true) */
  duration: number;
  /** Si true, le toast ne disparaît pas automatiquement */
  persistent: boolean;
}

/** Options passées par le consommateur (sans le type, géré par la méthode appelée) */
export interface ToastOptions {
  message: string;
  /** Durée en secondes. Par défaut : 4s */
  duration?: number;
  /** Si true, le toast reste jusqu'à fermeture manuelle */
  persistent?: boolean;
}

/** Interface exposée par le contexte */
export interface ToastContextValue {
  success: (options: ToastOptions) => void;
  error:   (options: ToastOptions) => void;
  info:    (options: ToastOptions) => void;
  warning: (options: ToastOptions) => void;
}
