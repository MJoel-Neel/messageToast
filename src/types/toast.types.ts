
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export type ToastPosition =
  | 'top-start'
  | 'top-end'
  | 'top-center'
  | 'bottom-start'
  | 'bottom-end'
  | 'bottom-center';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastContextValue {
  toasts: Toast[];
  showToast: (options: ToastOptions | string) => string;
  removeToast: (id: string) => void;
  pauseToast: (id: string) => void;
  resumeToast: (id: string) => void;
  position: ToastPosition;
  
  // Ajout des méthodes raccourcies :
  success: (options: string | Omit<ToastOptions, 'type'>) => string;
  error: (options: string | Omit<ToastOptions, 'type'>) => string;
  warning: (options: string | Omit<ToastOptions, 'type'>) => string;
  info: (options: string | Omit<ToastOptions, 'type'>) => string;
}

export interface ToastOptions {
  message: string;
  type?: ToastType;
  /** Durée en ms. `0` rend le toast persistant. */
  duration?: number;
  persistent?: boolean;
  action?: ToastAction;
}


export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration: number;
  action?: ToastAction;
}