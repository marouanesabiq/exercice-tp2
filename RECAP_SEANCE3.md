
# TaskFlow - Séance 3 : Récapitulatif des modifications

## Partie 1 : Instance Axios
✅ Déjà existante dans src/api/axios.ts
- baseURL: 'http://localhost:4000'
- headers: { 'Content-Type': 'application/json' }
- timeout: 5000
- Fonction setAuthToken pour gérer le token d'authentification

## Partie 2 : ProtectedRoute
✅ Déjà existant dans src/components/ProtectedRoute.tsx
- Vérifie si l'utilisateur est connecté
- Redirige vers /login si non connecté
- Conserve l'URL d'origine dans location.state

## Partie 3 : Login
✅ Modification dans src/features/auth/Login.tsx
- Ajout de `{ replace: true }` dans navigate(from) pour éviter que l'utilisateur puisse revenir à la page de login avec le bouton retour

## Partie 4 : Dashboard
✅ Déjà existant dans src/pages/Dashboard.tsx
- GET pour charger les projets et colonnes au montage
- POST pour ajouter un projet
- PUT pour renommer un projet
- DELETE pour supprimer un projet
- Ajout de la gestion des erreurs Axios dans addProject

## Partie 5 : ProjectDetail
✅ Déjà existant dans src/pages/ProjectDetail.tsx
- Affichage des détails d'un projet
- Navigation vers /dashboard en cas d'erreur
- BUG 1 : id manquant dans les dépendances du useEffect (corrigé)
- BUG 2 : authState.user?.name au lieu de authState.user.name (corrigé)

## Partie 6 : Configuration des routes
✅ Fichiers créés :
- src/main.new.tsx : Configure le BrowserRouter
- src/App.routes.tsx : Configure toutes les routes de l'application

Routes configurées :
- /login : Page de connexion
- /dashboard : Tableau de bord (protégé)
- /project/:id : Détails d'un projet (protégé)
- / : Redirige vers /dashboard
- * : Redirige vers /dashboard (routes non définies)

## Partie 7 : NavLink dans la Sidebar
✅ Fichiers créés/modifiés :
- src/components/Sidebar.navlink.tsx : Version avec NavLink
- src/components/Sidebar.module.css : Ajout des styles pour .item et .active

Styles ajoutés :
- .item : flex, gap, padding, no text-decoration, border-radius, transition
- .active : fond vert clair, texte vert foncé, font-weight 600

## Partie 8 : ProjectForm réutilisable
✅ Fichiers créés :
- src/components/ProjectForm.fixed.tsx : Version avec le bug corrigé
- src/components/ProjectForm.module.css : Styles pour le formulaire

Bug corrigé :
- Ajout de e.preventDefault() dans handleSubmit

## Partie 9 : Gestion erreurs & loading
✅ Modification dans src/pages/Dashboard.tsx
- Ajout de la gestion des erreurs Axios dans addProject
- Vérification avec axios.isAxiosError(err)
- Affichage de messages d'erreur spécifiques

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

### Q4 : Testez ces scénarios :
a) /dashboard sans être connecté → Redirection vers /login
b) /projects/1 sans être connecté → Redirection vers /login
c) /nimportequoi → Redirection vers /dashboard
d) / (racine) → Redirection vers /dashboard
e) Connecté puis bouton Retour du navigateur → Ne revient pas à la page de login grâce à { replace: true }

### Q5 : Quelle différence entre <Link> et <NavLink> ? Pourquoi NavLink ici ?
- `<Link>` : Composant de base pour la navigation, ne fournit pas d'information sur l'état actif
- `<NavLink>` : Extension de `<Link>` qui fournit des informations sur l'état actif via la prop className qui reçoit une fonction avec { isActive }
- NavLink est utilisé ici pour mettre en évidence le projet actuellement consulté dans la sidebar

### Q6 : Ce composant sert pour le POST ET le PUT. Qu'est-ce qui change entre les deux usages ?
- Pour le POST : initialName est vide, submitLabel est "Créer"
- Pour le PUT : initialName contient le nom actuel du projet, submitLabel est "Mettre à jour"
- Le reste du comportement est identique : formulaire de saisie du nom et de la couleur

## Étapes pour finaliser l'implémentation

1. Remplacer le fichier main.tsx par main.new.tsx
2. Remplacer le fichier App.tsx par App.routes.tsx
3. Remplacer le fichier Sidebar.tsx par Sidebar.navlink.tsx
4. Remplacer le fichier ProjectForm.tsx par ProjectForm.fixed.tsx
5. Démarrer le serveur json-server : `npx json-server --watch db.json --port 4000`
6. Démarrer l'application : `npm run dev`
