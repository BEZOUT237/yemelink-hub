# YEMELINK

Site React + Vite : services, portfolio, blog, communauté, assistant et espace administrateur.
Le site utilise Lovable Cloud pour les comptes, les données et l'assistant. Le même service reste accessible lorsque le site est hébergé sur Vercel.

## Développement

```sh
bun install
bun run dev
```

## Déploiement sur Vercel

1. Connecter ce dépôt GitHub au projet Vercel qui sert **https://yemelink.vercel.app**.
2. Choisir la branche de production du dépôt, le dossier racine de ce projet, le préréglage **Vite**, et Node.js **22**.
3. Utiliser `bun install` pour l'installation, `bun run build` pour la compilation et `dist` pour le dossier de sortie. `vercel.json` configure la compilation et les accès directs aux pages.
4. Dans **Vercel → Project → Settings → Environment Variables**, renseigner les valeurs publiques de connexion de ce projet :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_PROJECT_ID`
   Elles doivent correspondre au même Lovable Cloud que l'aperçu. Ce sont des valeurs publiques de connexion, pas des mots de passe.
5. Sélectionner les environnements Production et Preview appropriés. Après tout changement de variable, lancer un nouveau déploiement.
6. Dans **Lovable → Cloud → Users → Settings → Advanced → Redirect URLs**, autoriser `https://yemelink.vercel.app/**` pour les liens de confirmation des comptes. Préserver les adresses d'aperçu existantes.
7. Déployer le dernier commit. Vérifier dans Vercel que le commit affiché correspond à celui souhaité. En cas de déploiement automatique, une mise à jour de la branche connectée le déclenche.

**Ne pas ajouter de clé privée dans une variable `VITE_`, dans GitHub ou dans le navigateur.**
L'assistant appelle `yemelink-assistant` dans Lovable Cloud. Sa clé IA est gérée dans Lovable Cloud : il n'est pas nécessaire de la copier dans Vercel. Le point d'accès `api/assistant.ts` reste un relais de compatibilité pour les anciens clients.
L'utilisation IA consomme les crédits du projet ; ce n'est pas une API gratuite illimitée.

## Contrôles avant livraison

```sh
bun run build
node scripts/check-vercel-output.mjs
bun run preview
```

La vérification automatique du dépôt compile le site et contrôle les fichiers de sortie. Elle ne déploie rien et ne remplace pas les vérifications dans un navigateur.

À tester sur le domaine Vercel, après chaque déploiement :

- Ouvrir puis actualiser `/`, `/services`, `/portfolio`, `/about`, `/contact`, `/blog`, `/community`, `/assistant` et `/auth`.
- Vérifier que `/admin` ne montre pas le panneau administrateur sans connexion et que `/profile` demande une connexion.
- Vérifier les six projets, leurs images et leurs liens dans le portfolio.
- Envoyer une question à l'assistant et vérifier sa réponse.
- Sur mobile, contrôler l'absence de débordement horizontal et les animations.
- Avec vos comptes réels, tester confirmation d'adresse, connexion, déconnexion, historique, publication et réaction dans la communauté, et accès administrateur.
- Envoyer une demande de devis de test et vérifier sa présence dans l'administration. La réception par courriel n'est pas démontrée par l'enregistrement d'un devis.

## Limites de vérification

Une compilation réussie ne garantit pas que les variables Vercel, les comptes et les permissions de publication sont configurés. Le déploiement Vercel se gère dans le projet Vercel connecté ; publier dans Lovable ne met pas automatiquement à jour ce domaine Vercel.

Les contenus YouTube, Blogger et Instagram dépendent aussi de services externes ; le blog conserve du contenu sélectionné lorsque les flux ne répondent pas.
Les réglages de visibilité des données de communauté doivent être choisis avant de restreindre l'accès public.
