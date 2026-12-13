# Guide d'utilisation

## Prérequis

- Node.js ≥ 18
- npm ≥ 9

## Installation

```bash
git clone https://github.com/MJoel-Neel/messageToast.git
cd messageToast
npm install
```

## Lancer le projet

```bash
npm run dev
```

Ouvre `http://localhost:5173`.

## Démonstration

La page d'accueil propose :

- Un bouton par type de toast (`success`, `error`, `warning`, `info`)
- Un toast **persistant** (ne disparaît pas seul)
- Un toast avec **action** (« Annuler »)
- Un sélecteur de **position** (en bas à gauche)

## Intégrer dans ton propre projet

### 1. Copier les fichiers nécessaires

- `src/types/Toast.ts`
- `src/context/ToastContext.tsx`
- `src/components/ToastMessage.tsx`

### 2. Envelopper l'application

```tsx
import { ToastProvider } from './context/ToastContext';

createRoot(document.getElementById('root')!).render(
  <ToastProvider position="top-end">
    <App />
  </ToastProvider>,
);
```

### 3. Déclencher un toast

```tsx
const { showToast } = useToast();
showToast({ message: 'Enregistré !', type: 'success' });
```

### 4. Afficher les toasts

Place ce bloc **une seule fois** dans l'application (dans `App` par exemple) :

```tsx
const { toasts, removeToast, pauseToast, resumeToast, position } = useToast();

<div className={`toast toast-${position.replace('top', 'top').replace('bottom', 'bottom')} ...`}>
  <AnimatePresence>
    {toasts.map((t) => (
      <ToastMessage key={t.id} toast={t} onDismiss={removeToast} onPause={pauseToast} onResume={resumeToast} />
    ))}
  </AnimatePresence>
</div>
```

## Tests

```bash
npm run test        # une fois
npm run test:watch  # en continu
```

## Build

```bash
npm run build
npm run preview
```