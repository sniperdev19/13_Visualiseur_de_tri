# Visualiseur de tri (Sorting Visualizer)

> Projet #13 — 30 jours, 30 projets

Un outil interactif pour visualiser et comprendre le fonctionnement des principaux algorithmes de tri, pas à pas ou en animation continue.

---

## Fonctionnalités

- **11 algorithmes** visualisés en temps réel
- **Navigation pas-à-pas** ou **lecture automatique** avec 5 vitesses
- **Compteurs** de comparaisons et d'échanges en temps réel
- **4 types de données** initiales (aléatoire, presque triées, triées, inversées)
- **Taille du tableau** ajustable de 5 à 60 éléments
- **Panneau d'information** : description, pseudo-code, complexité pour chaque algorithme
- **Raccourcis clavier** pour une navigation rapide
- **Mode sombre / clair**
- **Affichage des valeurs et des indices** optionnel

---

## Algorithmes disponibles

| #  | Algorithme                                      | Meilleur cas | Pire cas   | Cas moyen    | Espace   |
| -- | ----------------------------------------------- | ------------ | ---------- | ------------ | -------- |
| 1  | **Tri à bulles** (Bubble Sort)           | O(n)         | O(n²)     | O(n²)       | O(1)     |
| 2  | **Tri par sélection** (Selection Sort)   | O(n²)       | O(n²)     | O(n²)       | O(1)     |
| 3  | **Tri par insertion** (Insertion Sort)    | O(n)         | O(n²)     | O(n²)       | O(1)     |
| 4  | **Tri fusion** (Merge Sort)               | O(n log n)   | O(n log n) | O(n log n)   | O(n)     |
| 5  | **Tri rapide** (Quick Sort)               | O(n log n)   | O(n²)     | O(n log n)   | O(log n) |
| 6  | **Tri par tas** (Heap Sort)               | O(n log n)   | O(n log n) | O(n log n)   | O(1)     |
| 7  | **Tri de Shell** (Shell Sort)             | O(n log n)   | O(n²)     | O(n log² n) | O(1)     |
| 8  | **Tri cocktail** (Cocktail Sort)          | O(n)         | O(n²)     | O(n²)       | O(1)     |
| 9  | **Tri à peigne** (Comb Sort)             | O(n log n)   | O(n²)     | O(n²/2ᵖ)   | O(1)     |
| 10 | **Tri gnome** (Gnome Sort)                | O(n)         | O(n²)     | O(n²)       | O(1)     |
| 11 | **Tri par dénombrement** (Counting Sort) | O(n+k)       | O(n+k)     | O(n+k)       | O(n+k)   |

---

## Légende des couleurs

| Couleur   | Signification                            |
| --------- | ---------------------------------------- |
| 🔵 Bleu   | Éléments fixes (non touchés)          |
| 🔴 Rouge  | Éléments en cours de comparaison       |
| 🟡 Jaune  | Éléments en cours d'échange           |
| 🟢 Vert   | Éléments triés (position définitive) |
| 🟣 Violet | Élément pivot (Quick Sort)             |

---

## Structure du projet

```
13_Visualiseur_de_tri/
├── index.html    # Structure HTML de l'application
├── style.css     # Styles (thème sombre/clair, layout grid)
├── script.js     # Logique : générateurs de pas + moteur d'animation
└── README.md     # Ce fichier
```

---

## Utilisation

### Via un serveur local (recommandé)

```bash
# Avec Python
python -m http.server 8000
# → http://localhost:8000

# Avec WAMP / XAMPP
# → http://localhost/PROJETS/30 jours 30 projets/13_Visualiseur_de_tri/
```

### Directement dans le navigateur

Double-cliquer sur `index.html` (fonctionne sans serveur, aucune dépendance externe).

---

## Raccourcis clavier

| Touche              | Action              |
| ------------------- | ------------------- |
| `Espace` ou `K` | Lecture / Pause     |
| `→` ou `L`     | Étape suivante     |
| `←` ou `J`     | Étape précédente |
| `Home`            | Retour au début    |
| `End`             | Aller à la fin     |

---

## Architecture technique

### Génération des étapes (`script.js`)

Chaque algorithme est un **générateur de pas** pur : il reçoit un tableau, simule le tri et enregistre chaque opération dans un tableau d'étapes. Chaque étape contient :

```js
{
  arr:       number[],   // état du tableau à cet instant
  comparing: number[],   // indices en cours de comparaison
  swapping:  number[],   // indices en cours d'échange
  sorted:    Set<number>,// indices définitivement triés
  pivot:     number|null,// indice du pivot (Quick Sort)
  message:   string      // description de l'opération
}
```

Le moteur d'animation ne fait que parcourir ce tableau de pas, ce qui permet la **navigation libre** (avant, arrière, saut direct) sans re-exécuter l'algorithme.

### Ajout d'un nouvel algorithme

1. Ajouter une entrée dans l'objet `ALGORITHMS` avec `name`, `description`, `pseudo`, `complexity` et `generate`.
2. Écrire la fonction `xxxSortSteps(arr)` qui retourne un tableau de pas.
3. Ajouter une `<option>` dans le `<select id="algoSelect">` de `index.html`.

---

## Technologies

- **HTML5** — structure sémantique
- **CSS3** — Grid layout, custom properties (variables CSS), transitions
- **JavaScript ES6+** — modules, destructuring, Sets, ResizeObserver
- Aucune dépendance externe, aucun framework

---

## Améliorations possibles

- [ ] Tri par base (Radix Sort)
- [ ] Tim Sort
- [ ] Bitonic Sort
- [ ] Comparaison côte-à-côte de deux algorithmes
- [ ] Graphique de performance en temps réel
- [ ] Son (fréquence audio proportionnelle à la hauteur des barres)
- [ ] Export GIF / vidéo de l'animation
