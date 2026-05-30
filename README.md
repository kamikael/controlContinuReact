# 🌦️ WeatherDash — Tableau de bord météo

Application météo interactive développée avec **React**, **TypeScript** et **Vite**.

---

## 👥 Membres du groupe

| Nom complet | Rôle |
|---|---|
| **MBARGA ESSOBE Harold** | Membre |
| **SALOU Mouhamed Akanwo** | Membre |

---

## 📋 Description du projet

**WeatherDash** est un dashboard météo qui affiche des données simulées pour plusieurs villes.
L'utilisateur sélectionne une ville dans un menu déroulant, et l'application affiche en temps réel :

- 🌡️ La **température** (en °C)
- 💧 Le taux d'**humidité** (en %)
- 🌤️ Une **icône animée** de la condition météo (ensoleillé, nuageux, pluvieux, neigeux)
- Un bouton **"Actualiser"** qui déclenche un rechargement simulé avec état de chargement

---

## 🏙️ Villes disponibles

| Ville | Température | Humidité | Condition |
|---|---|---|---|
| 🇧🇯 Cotonou | +31°C | 78% | ☀️ Ensoleillé |
| 🇫🇷 Paris | +14°C | 62% | ☁️ Nuageux |
| 🇯🇵 Tokyo | +22°C | 55% | 🌧️ Pluvieux |
| 🇨🇦 Montréal | -3°C | 80% | ❄️ Neigeux |

---

## 🛠️ Technologies utilisées

- **React 19** — Librairie UI
- **TypeScript** — Typage statique
- **Vite** — Bundler et serveur de développement
- **CSS Vanilla** — Styles (glassmorphism, animations, responsive)
- **SVG** — Icônes météo animées

---

## 📁 Structure du projet

```
src/
├── data/
│   └── weatherData.ts       ← Données simulées + types TypeScript
├── hooks/
│   └── useWeather.ts        ← Hook personnalisé (état, loading, refresh)
├── components/
│   └── WeatherIcon.tsx      ← Icônes SVG animées par condition
├── utils/
│   └── weatherUtils.ts      ← Fonctions utilitaires (couleurs, labels)
├── App.tsx                  ← Composant principal du dashboard
├── App.css                  ← Styles premium du dashboard
├── index.css                ← Reset CSS global
└── main.tsx                 ← Point d'entrée de l'application
```

---

## 🚀 Lancer le projet

### Installer les dépendances
```bash
npm install
```

### Démarrer le serveur de développement
```bash
npm run dev
```

L'application sera disponible sur → **http://localhost:5173**

---

## ✨ Fonctionnalités

- 🎨 **Thème dynamique** — le fond, les couleurs et les lueurs changent selon la météo de la ville sélectionnée
- 🔄 **État de chargement** — spinner animé lors du changement de ville ou de l'actualisation
- 💊 **Navigation rapide** — pills cliquables pour switcher de ville en un clic
- 📱 **Responsive** — adapté aux écrans mobiles et desktop
- ♿ **Accessibilité** — attributs `aria-*` pour les lecteurs d'écran
