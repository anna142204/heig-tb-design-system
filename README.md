## Design System – Travail de Bachelor

Ce dépôt présente un extrait du Design System développé dans le cadre de mon Travail de Bachelor à la HEIG-VD.

Il s'agit d'une extraction de la partie Design System d'une application métier développée avec Symfony et Twig. Afin de préserver la confidentialité du projet, seuls les éléments génériques liés au Design System ont été conservés. Aucun code métier, aucune donnée de l'application ni aucune logique fonctionnelle ne sont inclus.

### Objectif

Ce dépôt rassemble les principaux éléments techniques du Design System développés dans le cadre du projet, notamment :

les composants Symfony UX Twig Components ;
les Design Tokens définis avec Tailwind CSS ;
la configuration Storybook utilisée pour documenter les composants ;
la documentation technique et les conventions du Design System.

### Structure du dépôt

#### `templates/ds/`

Composants Twig du Design System (Button, Modal, Input, DatePicker, etc.), accompagnés de leurs fichiers `.stories.ts` générés automatiquement.

#### `src/Twig/Components/Ds/`

Classes PHP associées aux composants Symfony UX Twig Components.

#### `.storybook/`

Configuration de Storybook, comprenant le rendu SSR, le changement de thème (DSI/INDIP) et les éléments de configuration nécessaires au fonctionnement des composants.

#### `src/Storybook/StorybookController.php`

Contrôleur Symfony qui effectue le rendu côté serveur (SSR) des composants `Ds:*` pour Storybook, via la route `/_/storybook/{template}`.

#### `docs/project/frontend/design-system.md`

Documentation complète du Design System : conventions de développement, organisation des composants et bonnes pratiques.

#### `.claude/rules/design-system.md`

Règles destinées à Claude Code afin d'encadrer la génération de composants et de garantir le respect du Design System.

#### `assets/styles/tailwind.css`

Extrait du fichier Tailwind CSS contenant les Design Tokens et la configuration du thème.

### Éléments exclus

Les éléments suivants ne sont volontairement pas présents dans ce dépôt :

- logique métier de l'application ;
- contrôleurs, services et entités Symfony ;
- base de données ;
- contrôleurs Stimulus propres à l'application ;
- configuration complète du projet (Webpack, package.json, Docker, etc.) ;
- ressources internes et données confidentielles.

### Limites

Ce dépôt a pour vocation d'illustrer l'implémentation technique du Design System.

Il ne s'agit pas d'un projet autonome pouvant être exécuté directement. Certains éléments externes ont été retirés afin de préserver la confidentialité du projet d'origine.

### Contexte

Ce dépôt accompagne le Travail de Bachelor :

> **Conception et implémentation d'un Design System documenté pour standardiser l'interface et optimiser le développement front-end d'une application métier**

HEIG-VD – Département COMEM  
Bachelor en Ingénierie des médias  
Année académique 2025–2026
