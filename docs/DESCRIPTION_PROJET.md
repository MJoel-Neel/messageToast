# Description du projet

## Objectif

**MessageToast** est une petite bibliothèque interne (et son application de démonstration) fournissant un système de notifications **toast** pour React. Elle vise à offrir une expérience utilisateur soignée, accessible et animée, sans dépendre de solutions lourdes comme react-toastify.

## Public visé

- Développeurs React souhaitant un composant léger et facile à intégrer.
- Projets nécessitant un retour visuel immédiat aux actions utilisateur.

## Cas d'usage typiques

- Confirmation d'une action (sauvegarde, envoi de formulaire).
- Signalement d'une erreur réseau ou d'une validation.
- Message d'information temporaire.
- Toast avec action (« Annuler », « Voir »).
- Notifications persistantes tant que l'utilisateur ne ferme pas (téléchargement, traitement long).

## Différenciateurs

- **Accessibilité native** (`role`, `aria-live`, `aria-label`).
- **Pause au survol** — l'utilisateur peut lire un message sans se presser.
- **Positions configurables** via une simple prop.
- **Design cohérent** grâce à DaisyUI (thèmes intégrés).
- **Animations** via Framer Motion (entrée, sortie, repositionnement fluide).

## Hors périmètre

- Aucun backend, aucune persistance.
- Pas de gestion de file d'attente avancée (les toasts excédentaires sont supprimés, pas mis en attente).
- Pas d'export npm pour l'instant (projet d'application avant tout).