# Architecture

## Vue d'ensemble

```
src/
├── types/Toast.ts            → Types TypeScript partagés
├── context/ToastContext.tsx  → État global & logique métier
├── components/ToastMessage.tsx → Rendu d'un toast + animations
├── App.tsx                   → Démo + conteneur d'affichage
└── main.tsx                  → Point d'entrée React
```

## Flux de données

1. Un composant appelle `showToast(...)`.
2. Le `ToastProvider` crée un objet `Toast` avec un `id` unique et l'ajoute au state.
3. Un timer est enregistré dans une `Map` (`timersRef`) pour permettre pause/reprise.
4. `App` observe `toasts` et rend chaque élément via `ToastMessage`.
5. Framer Motion gère entrée/sortie/repositionnement (`AnimatePresence`, `layout`).
6. À l'expiration du timer ou sur clic, `removeToast` nettoie l'état **et** le timer.

## Composants clés

### `ToastProvider`

- Contient `toasts` (state) et `timersRef` (ref, non re-render).
- Expose via contexte : `showToast`, `removeToast`, `pauseToast`, `resumeToast`, `position`.
- Applique la limite `MAX_TOASTS = 5`.

### `ToastMessage`

- Composant purement présentationnel.
- Reçoit un `Toast` + 3 callbacks.
- Gère l'accessibilité (`role="alert"` pour erreurs).
- Suspend le timer au survol via `onMouseEnter`/`onMouseLeave`.

## Choix techniques

- **Contexte React plutôt qu'un store externe** : la portée est locale, l'API est simple, pas besoin de Zustand/Redux.
- **`Map<string, TimerState>`** : permet de retrouver le timer d'un toast en O(1) pour pause/reprise.
- **`crypto.randomUUID()`** : identifiants uniques garantis, pas de collision.
- **Framer Motion** : animation déclarative sans code impératif.

## Extensibilité

- **File d'attente** : remplacer le `shift()` dans `showToast` par un buffer.
- **Persistance** : ajouter `localStorage` pour survivre à un rechargement.
- **Export npm** : déplacer `types/`, `context/`, `components/` dans un package séparé et ajouter un build dédié.