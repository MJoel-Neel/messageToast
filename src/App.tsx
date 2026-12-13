import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ToastProvider, useToast } from './context/ToastContext';
import { ToastMessage } from './components/ToastMessage';
import type { ToastPosition } from './types/toast.types';
import './App.css';

const POSITION_CLASS: Record<ToastPosition, string> = {
  'top-start': 'toast-top toast-start',
  'top-end': 'toast-top toast-end',
  'top-center': 'toast-top toast-center',
  'bottom-start': 'toast-bottom toast-start',
  'bottom-end': 'toast-bottom toast-end',
  'bottom-center': 'toast-bottom toast-center',
};

function Demo() {
  const { toasts, showToast, removeToast, pauseToast, resumeToast, position, success, error } = useToast();

  return (
    <main className="min-h-screen bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-10">
        
        {/* En-tête */}
        <header className="text-center space-y-4">
          <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-2">
            v0.2.0
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-base-content sm:text-5xl">
            MessageToast
          </h1>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Un système de notifications toast moderne, accessible et animé pour React. Construit avec Tailwind CSS, DaisyUI et Framer Motion.
          </p>
        </header>

        {/* Grille de cartes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Carte 1 : Types */}
          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-base-content mb-2">Types de notifications</h2>
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-success btn-sm sm:btn-md" onClick={() => showToast({ message: 'Succès !', type: 'success' })}>
                  Succès
                </button>
                <button className="btn btn-error btn-sm sm:btn-md" onClick={() => showToast({ message: 'Une erreur est survenue.', type: 'error' })}>
                  Erreur
                </button>
                <button className="btn btn-warning btn-sm sm:btn-md" onClick={() => showToast({ message: 'Attention…', type: 'warning' })}>
                  Alerte
                </button>
                <button className="btn btn-info btn-sm sm:btn-md" onClick={() => showToast({ message: 'Information utile.', type: 'info' })}>
                  Info
                </button>
              </div>
            </div>
          </div>

          {/* Carte 2 : Avancé */}
          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-base-content mb-2">Cas avancés</h2>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  className="btn btn-neutral btn-sm sm:btn-md flex-1"
                  onClick={() => showToast({ message: 'Téléchargement en cours…', type: 'info', persistent: true })}
                >
                  Persistant
                </button>
                <button
                  className="btn btn-secondary btn-sm sm:btn-md flex-1"
                  onClick={() =>
                    showToast({
                      message: 'Élément supprimé.',
                      type: 'warning',
                      action: {
                        label: 'Annuler',
                        onClick: () => success('Action annulée !'),
                      },
                    })
                  }
                >
                  Avec action
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Indication */}
        <div className="alert alert-info shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span>Position actuelle : <strong>{position}</strong> — Survolez un toast pour mettre en pause son minuteur.</span>
        </div>

      </div>

      {/* Conteneur des Toasts */}
      <div className={`toast ${POSITION_CLASS[position]} z-50 p-4`} aria-label="Notifications">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastMessage
              key={toast.id}
              toast={toast}
              onDismiss={removeToast}
              onPause={pauseToast}
              onResume={resumeToast}
            />
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default function App() {
  const [position, setPosition] = useState<ToastPosition>('top-end');

  return (
    <ToastProvider position={position}>
      <Demo />
      
      {/* Widget de position */}
      <div className="fixed bottom-6 left-6 z-40">
        <div className="card bg-base-100 shadow-xl border border-base-300 w-48">
          <div className="card-body p-4">
            <label className="label-text font-semibold text-xs mb-1 block">Position des toasts</label>
            <select
              className="select select-bordered select-sm w-full"
              value={position}
              onChange={(e) => setPosition(e.target.value as ToastPosition)}
              aria-label="Choisir la position des toasts"
            >
              <option value="top-start">Haut Gauche</option>
              <option value="top-center">Haut Centre</option>
              <option value="top-end">Haut Droite</option>
              <option value="bottom-start">Bas Gauche</option>
              <option value="bottom-center">Bas Centre</option>
              <option value="bottom-end">Bas Droite</option>
            </select>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}