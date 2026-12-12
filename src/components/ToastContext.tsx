import { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import type { Toast, ToastContextValue, ToastOptions, ToastType } from '../types/toast.types';
import { ToastMessage } from './ToastMessage';

// ============================================================
// Constantes
// ============================================================

/** Nombre maximum de toasts simultanés à l'écran */
const MAX_TOASTS = 5;

/** Durée par défaut en secondes */
const DEFAULT_DURATION = 4;

// ============================================================
// Création du contexte
// La valeur initiale est `null` ; on vérifiera dans le hook useToast
// ============================================================
const ToastContext = createContext<ToastContextValue | null>(null);

// ============================================================
// Hook personnalisé : useToast
// Permet de consommer le contexte avec un message d'erreur clair
// si on oublie d'encapsuler avec <ToastProvider>
// ============================================================
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast doit être utilisé à l\'intérieur d\'un <ToastProvider>');
  }
  return ctx;
}

// ============================================================
// ToastProvider
// Responsabilité : gérer la liste des toasts et les exposer via contexte
// ============================================================
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  // ----------------------------------------------------------
  // Suppression d'un toast par son id
  // useCallback évite de recréer la fonction à chaque render
  // ----------------------------------------------------------
  const removeToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // ----------------------------------------------------------
  // Ajout d'un toast
  // - Respecte MAX_TOASTS (retire le plus ancien si dépassé)
  // - Lance le timer de suppression automatique si non-persistent
  // ----------------------------------------------------------
  const addToast = useCallback((options: ToastOptions, type: ToastType) => {
    const { message, duration = DEFAULT_DURATION, persistent = false } = options;
    const id = Date.now();

    const newToast: Toast = { id, message, type, duration, persistent };

    setToasts(prev => {
      // Si on dépasse la limite, on retire le toast le plus ancien (index 0)
      const trimmed = prev.length >= MAX_TOASTS ? prev.slice(1) : prev;
      return [...trimmed, newToast];
    });

    // Timer de suppression automatique uniquement pour les toasts non-persistants
    if (!persistent) {
      setTimeout(() => removeToast(id), duration * 1000);
    }
  }, [removeToast]);

  // ----------------------------------------------------------
  // API publique exposée via le contexte
  // Chaque méthode fixe le type — le consommateur ne peut pas l'overrider
  // ----------------------------------------------------------
  const contextValue: ToastContextValue = {
    success: (options) => addToast(options, 'success'),
    error:   (options) => addToast(options, 'error'),
    info:    (options) => addToast(options, 'info'),
    warning: (options) => addToast(options, 'warning'),
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      {/* 
        Conteneur des toasts — positionné en fixed en haut à droite 
        AnimatePresence est INDISPENSABLE pour que les animations `exit` fonctionnent.
        Sans lui, framer-motion ne sait pas quand un composant quitte le DOM.
      */}
      <div
        aria-live="polite"       // Accessibilité : le lecteur d'écran annoncera les nouveaux toasts
        aria-atomic="false"      // Chaque toast est annoncé individuellement
        className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none"
      >
        <AnimatePresence initial={false}>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              // --- Animations ---
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="pointer-events-auto" // Ré-active les clics sur les toasts
            >
              <ToastMessage
                toast={toast}
                onClose={removeToast}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
