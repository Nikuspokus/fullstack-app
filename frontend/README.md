# Frontend - Nuxt 3 + Pinia + TailwindCSS

Frontend moderne pour l'application fullstack, connecté au backend NestJS + Firebase.

## 🚀 Démarrage

### Installation
```bash
npm install
```

### Développement
```bash
npm run dev
```
L'application sera accessible sur http://localhost:5173

### Build de production
```bash
npm run build
npm run preview
```

## 📦 Technologies

- **Nuxt 3** - Framework Vue.js full-stack
- **Pinia** - Gestion d'état moderne pour Vue
- **TailwindCSS** - Framework CSS utilitaire
- **TypeScript** - Typage statique

## 🎨 Fonctionnalités

### Design System
- Composants UI réutilisables (Button, Input, Card, Modal)
- Palette de couleurs cohérente
- Animations fluides
- Système de spacing consistant

### Dark Mode
- Support thème clair/sombre
- Toggle de thème
- Sauvegarde des préférences dans localStorage
- Détection de la préférence système

### Notifications
- Toast élégantes pour le feedback utilisateur
- Types : success, error, warning, info
- Auto-dismiss configurable
- Animations d'entrée/sortie

### CRUD Utilisateurs
- Création d'utilisateurs
- Liste des utilisateurs
- Modification d'utilisateurs
- Suppression avec confirmation

## 📁 Structure

```
frontend/
├── assets/
│   └── css/
│       └── main.css          # Styles globaux
├── components/
│   ├── ui/                   # Design System
│   │   ├── Button.vue
│   │   ├── Input.vue
│   │   ├── Card.vue
│   │   ├── Modal.vue
│   │   └── Toast.vue
│   ├── UserCard.vue          # Carte utilisateur
│   ├── UserForm.vue          # Formulaire CRUD
│   ├── ThemeToggle.vue       # Toggle thème
│   └── LoadingSpinner.vue    # Spinner de chargement
├── composables/
│   ├── useApi.ts             # Client API HTTP
│   ├── useTheme.ts           # Gestion du thème
│   └── useToast.ts           # Notifications
├── pages/
│   └── index.vue             # Page principale
├── stores/
│   └── users.ts              # Store Pinia users
├── types/
│   ├── user.ts               # Types utilisateur
│   └── toast.ts              # Types notifications
├── app.vue                   # Point d'entrée
├── nuxt.config.ts            # Configuration Nuxt
└── tailwind.config.js        # Configuration Tailwind
```

## 🔌 Connexion Backend

L'application se connecte au backend NestJS sur `http://localhost:3000` par défaut.

Pour changer l'URL de l'API, créez un fichier `.env` :
```
NUXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

## 🎯 Composants Disponibles

### UI Components
- `<UiButton>` - Bouton avec variants (primary, secondary, danger, ghost)
- `<UiInput>` - Input avec validation et messages d'erreur
- `<UiCard>` - Carte avec header/body/footer slots
- `<UiModal>` - Modal avec backdrop et escape key
- `<UiToast>` - Container de notifications

### Composables
- `useApi()` - Requêtes HTTP (get, post, patch, delete)
- `useTheme()` - Gestion du dark mode
- `useToast()` - Affichage de notifications

### Store
- `useUsersStore()` - CRUD utilisateurs avec état global

## ♿ Accessibilité

- Navigation au clavier supportée
- ARIA labels sur les éléments interactifs
- Focus visibles
- Contraste de couleurs conforme

## 🎨 Personnalisation

### Couleurs
Modifiez `tailwind.config.js` pour personnaliser les couleurs.

### Animations
Les animations sont configurées dans `tailwind.config.js` et peuvent être étendues.

### Thème
Les variables CSS dans `assets/css/main.css` peuvent être personnalisées.

## 📝 Notes

- Le port par défaut est 5173
- Le dark mode est géré via la classe `dark` sur `<html>`
- Les notifications sont téléportées dans le `<body>`
- Tous les composants supportent TypeScript
