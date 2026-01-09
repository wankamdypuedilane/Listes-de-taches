# 📝 Todo List - Application React

Une application de gestion de tâches moderne et intuitive développée avec React et Vite.

## 📋 Table des matières

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Technologies utilisées](#technologies-utilisées)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [Scripts disponibles](#scripts-disponibles)
- [Architecture](#architecture)
- [Styles SCSS](#styles-scss)
- [Auteur](#auteur)
- [Licence](#licence)

## 🎯 Aperçu

Cette application Todo List permet de gérer facilement vos tâches quotidiennes. Elle offre une interface utilisateur simple et efficace pour ajouter, modifier, valider et supprimer des tâches. L'application utilise une architecture moderne avec Context API et useReducer pour une gestion d'état optimale.

## ✨ Fonctionnalités

- ✅ **Ajouter des tâches** : Créez rapidement de nouvelles tâches via un champ de saisie intuitif
- 📝 **Modifier des tâches** : Éditez le contenu de vos tâches existantes avec confirmation
- ✔️ **Valider des tâches** : Marquez vos tâches comme complétées avec un indicateur visuel
- 🗑️ **Supprimer des tâches** : Retirez les tâches dont vous n'avez plus besoin
- 🎯 **Sélection de tâches** : Sélectionnez une tâche pour la mettre en surbrillance
- ⌨️ **Support clavier** : Ajoutez et modifiez des tâches en appuyant sur la touche Entrée
- 📊 **Statistiques** : Visualisez le nombre de tâches complétées et en cours
- 🎨 **Interface moderne** : Design épuré avec styles SCSS personnalisés
- 🌓 **Gestion de thèmes** : Support des thèmes clair et sombre avec Context API
- ⚡ **Gestion d'état performante** : Utilisation de useReducer pour un état centralisé

## 🛠️ Technologies utilisées

- **React 19.2.0** - Bibliothèque JavaScript pour créer des interfaces utilisateur
- **Vite 7.3.0** - Build tool rapide et moderne
- **Sass 1.97.1** - Préprocesseur CSS pour des styles avancés
- **ESLint 9.39.1** - Linter pour maintenir la qualité du code
- **React SWC** - Compilateur ultra-rapide pour React

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- [Node.js](https://nodejs.org/) (version 14 ou supérieure)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

## 🚀 Installation

1. Clonez le dépôt :

```bash
git clone <url-du-repo>
cd todo-list
```

2. Installez les dépendances :

```bash
npm install
```

## 💻 Utilisation

### Mode développement

Lancez l'application en mode développement :

```bash
npm run dev
```

L'application sera accessible à l'adresse [http://localhost:5173](http://localhost:5173)

### Build de production

Créez une version optimisée pour la production :

```bash
npm run build
```

### Prévisualisation du build

Prévisualisez la version de production localement :

```bash
npm run preview
```

## 📁 Structure du projet

```
todo-list/
├── public/                  # Fichiers statiques publics
├── src/
│   ├── assets/
│   │   └── styles/          # Fichiers SCSS
│   │       ├── _bases.scss      # Styles de base de l'application
│   │       ├── _debug.scss      # Utilitaires de débogage visuels
│   │       ├── _flex.scss       # Classes utilitaires pour Flexbox
│   │       ├── _mixins.scss     # Mixins réutilisables
│   │       ├── _themes.scss     # Thèmes de l'application (clair et sombre)
│   │       ├── _utils.scss      # Classes utilitaires diverses
│   │       ├── _variables.scss  # Variables globales (couleurs, tailles, espacements)
│   │       └── index.scss       # Point d'entrée des styles
│   ├── components/          # Composants React
│   │   ├── AddTodo.jsx          # Composant pour ajouter une tâche
│   │   ├── Button.jsx           # Composant bouton réutilisable
│   │   ├── EditTodo.jsx         # Composant pour éditer une tâche
│   │   ├── TodoFeature.jsx      # Composant conteneur principal des fonctionnalités
│   │   ├── TodoItem.jsx         # Composant pour afficher une tâche individuelle
│   │   ├── TodoList.jsx         # Composant pour la liste de tâches
│   │   ├── TodoProvider.jsx     # Provider pour le contexte des todos
│   │   └── TodoStats.jsx        # Composant pour les statistiques des tâches
│   ├── context/             # Context API
│   │   ├── Theme.jsx            # Contexte de gestion des thèmes
│   │   └── TodoContext.jsx      # Contexte de gestion des tâches
│   ├── reducers/            # Reducers pour useReducer
│   │   └── TodoReducer.jsx      # Reducer pour la gestion de l'état des tâches
│   ├── App.jsx              # Composant principal
│   └── main.jsx             # Point d'entrée de l'application
├── eslint.config.js         # Configuration ESLint
├── vite.config.js           # Configuration Vite
├── package.json             # Dépendances et scripts
├── index.html               # Point d'entrée HTML
└── README.md                # Documentation du projet
```

## 📜 Scripts disponibles

- `npm run dev` - Lance le serveur de développement avec hot reload
- `npm run build` - Crée une version optimisée pour la production
- `npm run lint` - Vérifie la qualité du code avec ESLint
- `npm run preview` - Prévisualise la version de production

## 🏗️ Architecture

L'application utilise une architecture moderne React :

### Gestion d'état

- **TodoProvider** : Provider principal qui encapsule l'application
- **useReducer** : Gestion centralisée de l'état des tâches via TodoReducer
- **Context API** : Partage du contexte des todos et du thème entre les composants
- **TodoContext** : Contexte pour accéder aux tâches et aux actions depuis n'importe quel composant

### Composants

L'application est organisée en composants réutilisables et modulaires :

- **TodoFeature** : Composant conteneur principal qui coordonne tous les autres composants
- **TodoList** : Affiche la liste des tâches et gère leur sélection
- **TodoItem** : Représente une tâche individuelle avec ses actions
- **AddTodo** : Formulaire pour ajouter de nouvelles tâches
- **EditTodo** : Formulaire pour modifier une tâche existante
- **TodoStats** : Affiche les statistiques (nombre de tâches complétées/en cours)
- **Button** : Composant bouton réutilisable avec styles personnalisables

### Reducers

- **TodoReducer** : Gère les actions suivantes :
  - `ADD_TODO` : Ajouter une nouvelle tâche
  - `DELETE_TODO` : Supprimer une tâche
  - `UPDATE_TODO` : Modifier le contenu d'une tâche
  - `TOGGLE_TODO` : Marquer une tâche comme complétée/non complétée
  - `SELECT_TODO` : Sélectionner une tâche pour la mise en surbrillance

## 🎨 Styles SCSS

L'application utilise SCSS pour une gestion avancée des styles :

- **\_variables.scss** : Variables globales (couleurs, tailles, espacements, etc.)
- **\_themes.scss** : Thèmes de l'application (clair et sombre)
- **\_mixins.scss** : Mixins réutilisables pour éviter la duplication de code
- **\_flex.scss** : Classes utilitaires pour Flexbox
- **\_utils.scss** : Classes utilitaires diverses (marges, paddings, etc.)
- **\_bases.scss** : Styles de base de l'application (reset, typographie)
- **\_debug.scss** : Utilitaires de débogage visuels pour le développement
- **index.scss** : Point d'entrée qui importe tous les autres fichiers SCSS

## 👨‍💻 Auteur

Projet développé dans le cadre de la formation Dyma

## 📄 Licence

Ce projet est open source et disponible sous licence MIT.
