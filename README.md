# MessageToast

Système de notifications **toast** moderne et accessible pour React.
Construit avec **React 19**, **TypeScript**, **Tailwind CSS**, **DaisyUI** et **Framer Motion**.

## Fonctionnalités

- 4 types de toasts : `success`, `error`, `warning`, `info`
- 6 positions d'affichage (haut/bas × gauche/centre/droite)
- Disparition automatique configurable (ou persistante avec `duration: 0`)
- **Pause au survol** — le timer est suspendu quand la souris entre sur un toast
- **Actions personnalisées** (ex. bouton « Annuler »)
- Animations fluides via Framer Motion
- Accessible (`role`, `aria-live`, `aria-label`)
- Responsive mobile & desktop
- Limite configurable à 5 toasts simultanés (`MAX_TOASTS`)

## Installation

```bash
npm install
```

## Lancement

```bash
npm run dev
```

L'application de démonstration est disponible sur `http://localhost:5173`.

## Utilisation

Enveloppe ton application avec `ToastProvider`, puis appelle `useToast` dans n'importe quel composant enfant :

```tsx
import { ToastProvider, useToast } from './context/ToastContext';

function MonComposant() {
  const { showToast } = useToast();

  return (
    <button
      onClick={() =>
        showToast({
          message: 'Sauvegarde réussie !',
          type: 'success',
          duration: 3000,
        })
      }
    >
      Sauvegarder
    </button>
  );
}

export default function App() {
  return (
    <ToastProvider position="top-end">
      <MonComposant />
    </ToastProvider>
  );
}
```

## API

### `<ToastProvider>`

| Prop       | Type             | Défaut      | Description                      |
| ---------- | ---------------- | ----------- | -------------------------------- |
| `position` | `ToastPosition`  | `'top-end'` | Position d'affichage des toasts. |
| `children` | `ReactNode`      | —           | Contenu de l'application.        |

### `showToast(options | string)`

```ts
interface ToastOptions {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;   // ms, 0 = persistant, défaut : 4000
  action?: { label: string; onClick: () => void };
}
```

Retourne l'`id` du toast créé.

### Autres méthodes du hook

- `removeToast(id)` — supprime un toast
- `pauseToast(id)` / `resumeToast(id)` — pause/reprise du timer
- `toasts` — liste courante
- `position` — position active

## Scripts

```bash
npm run dev      # Développement
npm run build    # Build de production
npm run preview  # Prévisualisation du build
npm run test     # Tests unitaires (Vitest)
```

## Documentation

- [Guide d'utilisation](docs/GUIDE_UTILISATION.md)
- [Description du projet](docs/DESCRIPTION_PROJET.md)
- [Architecture](docs/ARCHITECTURE.md)

## Licence

MIT