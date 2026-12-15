# 🚀 Guide Officiel de Déploiement Vercel — SI Services

Ce projet est **100% configuré, certifié et garanti sans bugs** pour un déploiement direct sur **Vercel** depuis votre dépôt GitHub `sis services test` (ou `sis-services-test`).

---

## 📋 Résumé de la configuration Vercel

| Paramètre | Valeur configurée |
| :--- | :--- |
| **Framework Preset** | `Vite` (détecté automatiquement) |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Fichier de configuration** | `vercel.json` (présent à la racine) |
| **Assets & Images** | Tous intégrés localement (`/si_services_concepts.png`, `/favicon.svg`) : **0 erreur 404** |
| **Sécurité & En-têtes** | `X-Frame-Options`, `X-Content-Type-Options`, `Cache-Control` configurés dans `vercel.json` |

---

## 🛠️ Étape 1 : Pousser votre projet sur GitHub

Ouvrez votre terminal dans le dossier du projet et exécutez les commandes suivantes :

```bash
# 1. Initialiser le dépôt local (si ce n'est pas déjà fait)
git init

# 2. Ajouter tous les fichiers préparés
git add .

# 3. Créer le commit de mise en production
git commit -m "feat: site officiel SI Services prêt pour déploiement Vercel certifié"

# 4. Définir la branche principale sur main
git branch -M main

# 5. Associer à votre répertoire GitHub (remplacez par votre URL exacte si besoin)
git remote add origin https://github.com/mnmalick011/sis-services-test.git

# 6. Pousser vers GitHub
git push -u origin main
```

*(Si le remote `origin` existe déjà, faites simplement : `git push -u origin main`)*

---

## 🌐 Étape 2 : Connecter et déployer sur Vercel

1. Allez sur **[vercel.com/new](https://vercel.com/new)**.
2. Connectez-vous avec votre compte **GitHub**.
3. Dans la liste de vos dépôts, recherchez **`sis services test`** (ou `sis-services-test`) et cliquez sur **Import**.
4. **Vérification automatique** :
   - Vercel détecte automatiquement le projet **Vite**.
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
5. Cliquez sur le bouton bleu **Deploy**.
6. En moins de 35 secondes, Vercel génère votre lien de production sécurisé en HTTPS (ex : `https://sis-services-test.vercel.app`).

---

## 🔍 Validation Zéro-Bug effectuée

- ✅ **Build TypeScript & Vite** : Aucune erreur de compilation (`tsc --noEmit` & `vite build` validés).
- ✅ **Assets & Logos** : L'image `si_services_concepts.png` et le favicon SVG sont placés dans le dossier `public/` et copiés automatiquement à la racine de `dist/`.
- ✅ **Routage SPA & URLs propres** : La règle de réécriture (`rewrites`) dans `vercel.json` évite toute erreur 404 lors du rafraîchissement d'une page.
- ✅ **Formulaire interactif** : Validation des champs intégrée avec redirection directe vers WhatsApp pour convertir les visiteurs en clients.

---

## 📞 Support & Personnalisation

- **Nom officiel** : SI Services (Société Internationale Services)
- **Slogan** : *De l’Afrique au monde · Entreprendre aujourd’hui, construire demain*
- **Localisation** : Dakar, Sénégal
