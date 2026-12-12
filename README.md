# Nomade — template Tailwind CSS v4

Projet final du module **Tailwind CSS** (4 IWB, classe 2, 2026-2027).
Groupe : **Noah Chantin, Youcef El Seddik, Djamel Ouazib**.

Nomade est un template générique de **site vitrine** pour une agence de voyages fictive.
Il comporte 4 pages en HTML statique, mises en forme uniquement avec Tailwind CSS v4.
Il fonctionne sans framework et sans dépendance externe à l'exécution.

| Page                | Contenu principal                                                                     |
| ------------------- | ------------------------------------------------------------------------------------- |
| `index.html`        | Hero, chiffres clés, grille de destinations, atouts, étapes, avis, newsletter         |
| `destinations.html` | Recherche et filtres (texte, continent, budget, style), 8 cartes, formules tarifaires |
| `a-propos.html`     | Mission et valeurs, frise chronologique, équipe, FAQ                                  |
| `contact.html`      | Coordonnées et formulaire de demande de devis avec validation complète                |

## Prérequis

- [Node.js](https://nodejs.org/) 18 ou plus récent (avec `npm`)
- Un navigateur récent (Chrome, Firefox, Edge ou Safari)

## Installation et lancement

```bash
npm install          # installe Tailwind CSS v4, son CLI et Prettier
npm run dev          # terminal 1 : génère dist/style.css et surveille les modifications
npm run serve        # terminal 2 : serveur local, puis ouvrir http://localhost:3000
```

Le dossier `dist/` (CSS généré) et `node_modules/` ne sont pas versionnés (voir `.gitignore`).
Après un `git clone`, lancez `npm install` puis `npm run build` (ou `npm run dev`) avant d'ouvrir les pages.

L'archive `.zip` du rendu contient en revanche `dist/style.css` déjà compilé.
Dans ce cas, vous pouvez ouvrir `index.html` directement dans un navigateur, sans rien installer.

| Script                 | Rôle                                                       |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Compile `assets/styles/main.css` en mode surveillance      |
| `npm run build`        | Compile une version minifiée pour la mise en ligne         |
| `npm run serve`        | Lance un serveur statique local                            |
| `npm run format`       | Formate le code et trie les classes Tailwind avec Prettier |
| `npm run format:check` | Vérifie le formatage sans modifier les fichiers            |

## Structure

```
├── index.html, destinations.html, a-propos.html, contact.html
├── assets/
│   ├── styles/main.css      # source Tailwind : @theme, @layer, @utility, @custom-variant
│   ├── js/theme-init.js     # applique le thème avant l'affichage (pas de flash)
│   ├── js/main.js           # bascule clair/sombre + localStorage, menu mobile
│   ├── js/form.js           # validation des formulaires (messages, états, succès)
│   ├── js/filters.js        # filtrage des destinations
│   └── images/              # illustrations SVG locales
├── dist/style.css           # CSS généré par Tailwind
├── docs/                    # rapport PDF et support de soutenance
├── .prettierrc              # Prettier + prettier-plugin-tailwindcss
└── package.json
```

## Notions du cours mises en œuvre

- **Fondamentaux** : couleurs, opacité (`bg-white/80`), espacements, typographie, bordures, ombres, `size-*`, `aspect-*`, `object-cover`, `sr-only`, `truncate` et `space-y-*` / `divide-y`.
- **Flexbox et Grid** : barre de navigation, grilles `grid-cols-*`, carte principale `lg:col-span-2 lg:row-span-2` et colonnes arbitraires `grid-cols-[18rem_1fr]`. Utilitaire `grid-auto-fit` en `auto-fit` / `minmax`.
- **Responsive** : approche mobile-first avec `sm:` / `md:` / `lg:` et menu burger sous `md`. Container queries (`@container`, `@xl:`) sur les cartes de destination.
- **États** :
  - `hover:`, `focus-visible:`, `active:` et `disabled:` ;
  - `group-*`, `peer-*` et `has-*` ;
  - `before:` / `after:` ;
  - `first:` / `last:` / `odd:` / `even:` ;
  - transitions et `motion-reduce:`.
- **Positionnement** : header `sticky` avec `backdrop-blur`, badges `absolute`, bouton flottant `fixed`, `z-*` et `overflow-hidden`.
- **Dark mode** : `@custom-variant dark` déclenché par la classe `.dark`. Le choix est mémorisé dans `localStorage` et la préférence système est suivie par défaut.
- **Personnalisation** : tokens `@theme` (`brand`, `sun`, polices, `--radius-card`, ombres) et composants `@layer components` + `@apply`. Variantes `@variant dark`, utilitaires `@utility`, `@source`.
- **Bonnes pratiques** :
  - classes complètes, donc détectables ;
  - code formaté par Prettier ;
  - HTML sémantique ;
  - labels associés aux champs ;
  - lien d'évitement ;
  - contrastes AA vérifiés.

## Licence

MIT — voir [LICENSE](LICENSE).
