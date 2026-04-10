
# TaskFlow - Séance 3 : React Router v6, Axios & Routes Protégées

## Objectifs
- Implémenter le routage avec React Router v6
- Utiliser Axios pour les requêtes HTTP
- Créer des routes protégées
- Implémenter un CRUD complet pour les projets

## Modifications apportées

### 1. Instance Axios (src/api/axios.ts)
Déjà existante, configurée avec :
- baseURL: 'http://localhost:4000'
- headers: { 'Content-Type': 'application/json' }
- timeout: 5000
- Fonction setAuthToken pour gérer le token d'authentification

### 2. ProtectedRoute (src/components/ProtectedRoute.tsx)
Déjà existant, composant qui protège les routes nécessitant une authentification :
- Vérifie si l'utilisateur est connecté
- Redirige vers /login si non connecté
- Conserve l'URL d'origine dans location.state

### 3. Login (src/features/auth/Login.tsx)
**Correction apportée :**
- Ajout de `{ replace: true }` dans navigate(from) pour éviter que l'utilisateur puisse revenir à la page de login avec le bouton retour

### 4. Dashboard (src/pages/Dashboard.tsx)
Déjà existant avec :
- GET pour charger les projets et colonnes au montage
- POST pour ajouter un projet
- PUT pour renommer un projet
- DELETE pour supprimer un projet

### 5. ProjectDetail (src/pages/ProjectDetail.tsx)
Déjà existant avec :
- Affichage des détails d'un projet
- Navigation vers /dashboard en cas d'erreur
- BUG 1 : id manquant dans les dépendances du useEffect (corrigé)
- BUG 2 : authState.user?.name au lieu de authState.user.name (corrigé)

### 6. Sidebar (src/components/Sidebar.tsx)
**Nouvelle version créée (Sidebar.new.tsx) :**
- Ajout de la navigation vers les détails des projets avec Link de react-router-dom
- Chaque projet est maintenant cliquable et redirige vers /project/:id

### 7. Sidebar.module.css
**Modification apportée :**
- Ajout du style pour les liens (.link)
- Effet de hover avec la couleur verte de l'application

### 8. App.tsx
**Nouvelle version créée (App.new.tsx) :**
- Implémentation du routage avec BrowserRouter, Routes et Route
- Route /login pour la page de connexion
- Route /dashboard protégée pour le tableau de bord
- Route /project/:id protégée pour les détails d'un projet
- Route / redirige vers /dashboard
- Route * redirige vers /dashboard pour les routes non définies

## Réponses aux questions théoriques

### Q1 : Pourquoi (composant) et pas navigate() (hook) ici ?
Le composant `ProtectedRoute` est utilisé car :
- Les hooks (comme `navigate()`) ne peuvent être appelés qu'à l'intérieur d'un composant React
- `ProtectedRoute` est un composant qui enveloppe d'autres composants pour les protéger
- Il permet de rendre conditionnellement soit les enfants protégés, soit une redirection
- C'est plus déclaratif et réutilisable que d'appeler `navigate()` dans chaque composant protégé

### Q2 : Quelle différence entre navigate(from) et navigate(from, { replace: true }) ?
- `navigate(from)` : ajoute une nouvelle entrée dans l'historique de navigation, l'utilisateur peut revenir à la page précédente avec le bouton retour
- `navigate(from, { replace: true })` : remplace l'entrée actuelle dans l'historique, l'utilisateur ne peut pas revenir à la page précédente avec le bouton retour

### Q3 : Après un POST, pourquoi fait-on setProjects(prev => [...prev, data]) plutôt qu'un re-fetch GET ?
- Performance : évite une requête réseau supplémentaire
- UX : mise à jour immédiate de l'interface sans temps de chargement
- Optimisme : on sait déjà ce qu'on a envoyé, pas besoin de le recharger
- Cohérence : évite les problèmes de concurrence si d'autres utilisateurs modifient les données

## Étapes pour finaliser l'implémentation

1. Remplacer le fichier App.tsx par App.new.tsx
2. Remplacer le fichier Sidebar.tsx par Sidebar.new.tsx
3. Démarrer le serveur json-server : `npx json-server --watch db.json --port 4000`
4. Démarrer l'application : `npm run dev`

## Structure des routes

- `/` : Redirige vers /dashboard
- `/login` : Page de connexion
- `/dashboard` : Tableau de bord (protégé)
- `/project/:id` : Détails d'un projet (protégé)
- `*` : Redirige vers /dashboard (routes non définies)
