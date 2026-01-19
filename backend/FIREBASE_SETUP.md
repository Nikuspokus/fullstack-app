# Guide de Configuration Firebase

Ce guide vous explique comment configurer Firebase pour votre backend NestJS.

## 📋 Prérequis

- Un compte Google
- Accès à la [Firebase Console](https://console.firebase.google.com/)

## 🚀 Étapes de Configuration

### 1. Créer un Projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Cliquez sur **"Ajouter un projet"** (ou utilisez un projet existant)
3. Suivez les étapes de création:
   - Donnez un nom à votre projet
   - Configurez Google Analytics (optionnel)
   - Attendez que le projet soit créé

### 2. Activer Firestore Database

1. Dans la console Firebase, cliquez sur **"Firestore Database"** dans le menu de gauche
2. Cliquez sur **"Créer une base de données"**
3. Choisissez le mode de démarrage:
   - **Mode test** (pour le développement) - permet toutes les lectures/écritures pendant 30 jours
   - **Mode production** - nécessite des règles de sécurité
4. Choisissez l'emplacement de votre base de données (généralement proche de vos utilisateurs)
5. Cliquez sur **"Activer"**

### 3. Télécharger les Credentials (Service Account Key)

1. Dans la console Firebase, cliquez sur l'icône **⚙️** (paramètres) > **Paramètres du projet**
2. Allez dans l'onglet **"Comptes de service"**
3. Cliquez sur **"Générer une nouvelle clé privée"**
4. Confirmez en cliquant sur **"Générer la clé"**
5. Un fichier JSON sera téléchargé automatiquement

### 4. Installation dans le Backend

1. **Renommez le fichier téléchargé** en `firebase-credentials.json`
2. **Déplacez le fichier** dans le dossier `backend/` de votre projet:
   ```
   fullstack-app/
   └── backend/
       ├── firebase-credentials.json  ← ICI
       ├── src/
       ├── package.json
       └── ...
   ```

3. **Vérifiez le .gitignore**: Le fichier `firebase-credentials.json` doit être dans `.gitignore` (c'est déjà fait ✅)

### 5. Démarrer le Backend

```bash
cd backend
npm run start:dev
```

Vous devriez voir dans la console:
```
✅ Firebase initialized successfully
```

## 🧪 Tester l'API Users

### Créer un utilisateur
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "age": 30}'
```

### Récupérer tous les utilisateurs
```bash
curl http://localhost:3000/users
```

### Récupérer un utilisateur spécifique
```bash
curl http://localhost:3000/users/{id}
```

### Modifier un utilisateur
```bash
curl -X PATCH http://localhost:3000/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe"}'
```

### Supprimer un utilisateur
```bash
curl -X DELETE http://localhost:3000/users/{id}
```

## 📊 Vérifier les Données dans Firebase

1. Retournez dans la [Firebase Console](https://console.firebase.google.com/)
2. Allez dans **Firestore Database**
3. Vous devriez voir une collection `users` avec vos données

## ⚠️ Règles de Sécurité Firestore (Important pour la Production)

Pour le développement, les règles sont en mode test. Pour la production:

1. Allez dans **Firestore Database** > **Règles**
2. Configurez des règles appropriées, par exemple:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Example: only authenticated users can read/write
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 🔐 Sécurité Important

- ❌ **NE JAMAIS** commiter `firebase-credentials.json` dans Git
- ✅ Le fichier est déjà dans `.gitignore`
- ✅ Utilisez des variables d'environnement en production
- ✅ Activez les règles de sécurité Firestore en production

## 📁 Structure du Code

```
backend/src/
├── firebase/
│   ├── firebase.module.ts   # Module Firebase global
│   └── firebase.service.ts  # Service pour accéder à Firestore
│
└── users/                   # Exemple de module utilisant Firebase
    ├── users.module.ts
    ├── users.controller.ts  # Endpoints REST
    ├── users.service.ts     # Logique métier + Firestore
    └── dto/
        ├── create-user.dto.ts
        └── update-user.dto.ts
```

## 🎯 Prochaines Étapes

1. Créer d'autres modules (posts, comments, etc.)
2. Ajouter l'authentification Firebase Auth
3. Implémenter des relations entre collections
4. Ajouter la validation avec `class-validator`
5. Configurer les règles de sécurité Firestore

## 🆘 Problèmes Courants

### Erreur: Firebase initialization error
- Vérifiez que `firebase-credentials.json` est bien dans `backend/`
- Vérifiez que le fichier JSON est valide
- Vérifiez que Firestore est activé dans la console

### Erreur: Permission denied
- Vérifiez les règles de sécurité dans Firestore
- En mode test, les règles sont ouvertes pendant 30 jours

### Les données n'apparaissent pas dans Firestore
- Vérifiez la console backend pour les erreurs
- Vérifiez que vous êtes dans le bon projet Firebase
- Regardez l'onglet "Firestore Database" et non "Realtime Database"
