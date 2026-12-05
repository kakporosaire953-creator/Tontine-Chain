# 🚀 Quick Start - TontineChain React + TypeScript

## Installation Rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir le navigateur
# http://localhost:5173
```

## 🎯 Accès Rapide

### Mode Démo (Sans Backend)
1. Aller sur http://localhost:5173/login
2. Cliquer sur "Accès Direct (Mode Démo)"
3. Vous êtes redirigé vers le dashboard

### Mode Production (Avec Backend)
1. Entrer votre numéro de téléphone : `+229 97 00 00 00`
2. Cliquer sur "Recevoir le code OTP"
3. Entrer le code reçu par SMS/WhatsApp
4. Vous êtes connecté

## 📱 Navigation

### Pages Publiques
- `/` - Page d'accueil
- `/login` - Connexion
- `/signup` - Inscription

### Pages Privées (après connexion)
- `/dashboard` - Tableau de bord
- `/mes-tontines` - Mes tontines
- `/create-tontine` - Créer une tontine
- `/join-tontine` - Rejoindre
- `/paiement` - Paiements
- `/messagerie` - Chat
- `/assistant-yao` - Assistant IA
- `/profil` - Mon profil

## 🛠️ Commandes Utiles

```bash
# Développement
npm run dev

# Build production
npm run build

# Preview production
npm run preview

# Lint code
npm run lint
```

## 🔑 Variables d'Environnement

Créer un fichier `.env` :

```env
VITE_API_BASE_URL=https://tonnine-benin-backend.onrender.com/api/v1
```

## 📦 Structure du Code

```
src/
├── components/     # Composants réutilisables
├── pages/          # Pages de l'app
├── services/       # API calls
├── stores/         # State management
├── types/          # TypeScript types
└── App.tsx         # Router principal
```

## 🎨 CSS

Tous les styles originaux sont conservés dans `/css`:
- `base.css` - Variables & reset
- `components.css` - Composants UI
- `style.css` - Styles principaux
- `animations.css` - Animations

## 🔐 Authentification

Le système utilise JWT tokens stockés dans localStorage :
- `tontine_token` ou `authToken`
- Envoyé automatiquement dans chaque requête API
- Déconnexion automatique si token invalide

## 🐛 Debug

### React DevTools
Installer l'extension React DevTools dans Chrome/Firefox

### Console Logs
Tous les appels API sont loggés en mode dev

### TypeScript Errors
Vérifier le terminal pour les erreurs de type

## 📞 Support

Pour toute question :
- Documentation complète : `MIGRATION_REACT_TYPESCRIPT.md`
- Backend API : `https://tonnine-benin-backend.onrender.com/api/v1`

---

**Bon développement ! 🚀**
