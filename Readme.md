# Espace El Hana — Site Web Officiel

Site vitrine de luxe pour **Espace El Hana**, salle des fêtes à Sousse, Tunisie.  
Construit avec React, TypeScript, Vite et Tailwind CSS.

---

## 🌐 Aperçu

| Page | Description |
|---|---|
| `/` | Page d'accueil avec hero, stats et services |
| `/about` | Histoire, valeurs et équipe |
| `/gallery` | Galerie filtrée par catégorie avec lightbox |
| `/services` | Détail des prestations |
| `/testimonials` | Avis clients |
| `/contact` | Coordonnées, carte Google Maps et réseaux sociaux |

---

## 🛠️ Stack technique

- **React 18** + **TypeScript**
- **Vite** — bundler ultra-rapide
- **Tailwind CSS** — styles utilitaires
- **Framer Motion** — animations
- **React Router v6** — navigation
- **React Hook Form** — gestion de formulaires
- **Lucide React** — icônes

---

## 📁 Structure du projet

```
src/
├── components/       # Composants réutilisables (UI, Navbar, Footer…)
├── data/
│   └── siteData.ts   # Toutes les données du site (textes, images, liens)
├── pages/            # Pages de l'application
├── storage/          # Images et médias
├── styles/
│   └── index.css     # Variables CSS et styles globaux
└── types.ts          # Types TypeScript partagés
```

---

## 🚀 Démarrage local

### Prérequis
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/TON_USERNAME/salle-fetes.git
cd salle-fetes
npm install
```

### Développement

```bash
npm run dev
```

Ouvre [http://localhost:5173](http://localhost:5173) dans ton navigateur.

### Build de production

```bash
npm run build
```

Les fichiers compilés se trouvent dans le dossier `dist/`.

### Prévisualiser le build

```bash
npm run preview
```

---

## ✏️ Personnalisation

Toutes les données du site se trouvent dans **`src/data/siteData.ts`** :

```ts
export const siteInfo = {
  name: 'Espace El Hana',
  phone: '+216 93 197 735',
  instagram: 'https://www.instagram.com/espace.elhana.sousse/',
  facebook: 'https://www.facebook.com/p/Espace-El-HANA-100057155211531/',
  whatsapp: 'https://wa.me/21693197735',
  // ...
};
```

Pour **changer les images**, remplace les fichiers dans `src/storage/` et mets à jour les imports dans `siteData.ts`.

---

## 🎨 Palette de couleurs

Inspirée de l'ambiance beige/or/crème de la salle.

| Nom | Valeur | Usage |
|---|---|---|
| `gold-500` | `#c9a84c` | Accents, boutons primaires |
| `cream` | `#f5edd6` | Fond principal |
| `champagne` | `#f2e4c4` | Cartes, sections |
| `midnight` | `#3b2a14` | Textes foncés |
| `ivory` | `#faf7f0` | Fonds clairs |

---

## ☁️ Déploiement sur Vercel

1. Pousse le projet sur GitHub
2. Connecte le repo sur [vercel.com](https://vercel.com)
3. Paramètres de build :
   - **Framework** : Vite
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
4. Clique **Deploy** ✅

Chaque `git push` déclenche un redéploiement automatique.

---

## 📞 Contact

**Espace El Hana** — Sousse, Tunisie  
📱 +216 93 197 735  
📘 [Facebook](https://www.facebook.com/p/Espace-El-HANA-100057155211531/)  
📸 [Instagram](https://www.instagram.com/espace.elhana.sousse/)  
💬 [WhatsApp](https://wa.me/21693197735)