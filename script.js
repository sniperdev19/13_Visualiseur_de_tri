/* ============================================================
   SORTING VISUALIZER — script.js
   Algorithms: Bubble, Selection, Insertion, Merge, Quick, Heap,
               Shell, Cocktail, Comb, Gnome, Counting
   ============================================================ */

"use strict";

// ─── ALGORITHM METADATA ───────────────────────────────────────────────────────

const ALGORITHMS = {
  bubble: {
    name: "Tri à bulles (Bubble Sort)",
    description:
      "Le tri à bulles est un algorithme simple qui compare répétitivement des paires d'éléments adjacents et échange leur position si elles sont dans le mauvais ordre.\n\nLes plus grands éléments « remontent » à la fin du tableau à chaque itération, comme des bulles à la surface.",
    pseudo: `pour i de 0 à n-1
  pour j de 0 à n-i-2
    si tab[j] > tab[j+1]
      échanger tab[j]
             et tab[j+1]`,
    complexity: [
      { label: "Meilleur cas", value: "O(n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n²)", cls: "tag-red" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: bubbleSortSteps,
  },
  selection: {
    name: "Tri par sélection (Selection Sort)",
    description:
      "Le tri par sélection divise le tableau en deux parties : une partie triée et une partie non triée. À chaque itération, il trouve le minimum de la partie non triée et le place à la fin de la partie triée.",
    pseudo: `pour i de 0 à n-1
  minIdx ← i
  pour j de i+1 à n-1
    si tab[j] < tab[minIdx]
      minIdx ← j
  échanger tab[i] et tab[minIdx]`,
    complexity: [
      { label: "Meilleur cas", value: "O(n²)", cls: "tag-orange" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n²)", cls: "tag-red" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: selectionSortSteps,
  },
  insertion: {
    name: "Tri par insertion (Insertion Sort)",
    description:
      "Le tri par insertion construit le tableau trié un élément à la fois. Chaque nouvel élément est inséré à sa bonne position parmi les éléments déjà triés, comme on trie des cartes à jouer dans la main.",
    pseudo: `pour i de 1 à n-1
  clé ← tab[i]
  j ← i - 1
  tant que j ≥ 0 et tab[j] > clé
    tab[j+1] ← tab[j]
    j ← j - 1
  tab[j+1] ← clé`,
    complexity: [
      { label: "Meilleur cas", value: "O(n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n²)", cls: "tag-red" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: insertionSortSteps,
  },
  merge: {
    name: "Tri fusion (Merge Sort)",
    description:
      "Le tri fusion est un algorithme diviser-pour-régner. Il divise le tableau en deux moitiés, les trie récursivement, puis fusionne les deux moitiés triées. Il garantit O(n log n) dans tous les cas.",
    pseudo: `fonction fusionTri(tab, g, d)
  si g < d
    m ← (g + d) / 2
    fusionTri(tab, g, m)
    fusionTri(tab, m+1, d)
    fusionner(tab, g, m, d)`,
    complexity: [
      { label: "Meilleur cas", value: "O(n log n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n log n)", cls: "tag-orange" },
      { label: "Cas moyen", value: "O(n log n)", cls: "tag-orange" },
      { label: "Espace", value: "O(n)", cls: "tag-orange" },
    ],
    generate: mergeSortSteps,
  },
  quick: {
    name: "Tri rapide (Quick Sort)",
    description:
      "Le tri rapide choisit un élément pivot et partitionne le tableau autour de lui. Les éléments plus petits vont à gauche, les plus grands à droite. Puis il trie récursivement chaque partition.",
    pseudo: `fonction triRapide(tab, g, d)
  si g < d
    pivot ← partition(tab, g, d)
    triRapide(tab, g, pivot-1)
    triRapide(tab, pivot+1, d)`,
    complexity: [
      { label: "Meilleur cas", value: "O(n log n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n log n)", cls: "tag-green" },
      { label: "Espace", value: "O(log n)", cls: "tag-blue" },
    ],
    generate: quickSortSteps,
  },
  heap: {
    name: "Tri par tas (Heap Sort)",
    description:
      "Le tri par tas utilise un tas binaire (max-heap). Il construit d'abord un max-heap, puis extrait répétitivement le maximum et le place à la fin du tableau. Garantit O(n log n) sans espace supplémentaire.",
    pseudo: `construire maxHeap(tab)
pour i de n-1 à 1
  échanger tab[0] et tab[i]
  entasser(tab, 0, i)`,
    complexity: [
      { label: "Meilleur cas", value: "O(n log n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n log n)", cls: "tag-orange" },
      { label: "Cas moyen", value: "O(n log n)", cls: "tag-orange" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: heapSortSteps,
  },
  shell: {
    name: "Tri de Shell (Shell Sort)",
    description:
      "Le tri de Shell est une généralisation du tri par insertion. Il commence par trier des éléments distants d'un grand écart (gap), puis réduit progressivement cet écart. Cela permet de déplacer rapidement les éléments loin de leur position finale.",
    pseudo: `gap ← n / 2
tant que gap > 0
  pour i de gap à n-1
    clé ← tab[i]
    j ← i
    tant que j >= gap et tab[j-gap] > clé
      tab[j] ← tab[j-gap]
      j ← j - gap
    tab[j] ← clé
  gap ← gap / 2`,
    complexity: [
      { label: "Meilleur cas", value: "O(n log n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n log²n)", cls: "tag-orange" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: shellSortSteps,
  },
  cocktail: {
    name: "Tri cocktail (Cocktail Sort)",
    description:
      "Le tri cocktail (ou tri à bulles bidirectionnel) est une variante du tri à bulles. Il parcourt le tableau dans les deux sens alternativement : de gauche à droite pour placer le maximum, puis de droite à gauche pour placer le minimum.",
    pseudo: `début ← 0, fin ← n-1
tant que début < fin
  de début à fin : buller vers la droite
  fin ← fin - 1
  de fin à début : buller vers la gauche
  début ← début + 1`,
    complexity: [
      { label: "Meilleur cas", value: "O(n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n²)", cls: "tag-red" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: cocktailSortSteps,
  },
  comb: {
    name: "Tri à peigne (Comb Sort)",
    description:
      "Le tri à peigne améliore le tri à bulles en utilisant un écart (gap) initialement large pour comparer des éléments non adjacents. L'écart est réduit à chaque itération par un facteur de réduction (~1.3) jusqu'à atteindre 1.",
    pseudo: `gap ← n
shrink ← 1.3
tant que gap > 1 ou échangé
  gap ← floor(gap / shrink)
  échangé ← faux
  pour i de 0 à n-gap-1
    si tab[i] > tab[i+gap]
      échanger, échangé ← vrai`,
    complexity: [
      { label: "Meilleur cas", value: "O(n log n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n²/2ᵖ)", cls: "tag-orange" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: combSortSteps,
  },
  gnome: {
    name: "Tri gnome (Gnome Sort)",
    description:
      "Le tri gnome (ou tri stupide amélioré) fonctionne comme un gnome de jardin qui trie des pots de fleurs. Il avance tant que les éléments sont dans l'ordre, recule pour corriger quand ils ne le sont pas.",
    pseudo: `pos ← 0
tant que pos < n
  si pos == 0 ou tab[pos] >= tab[pos-1]
    pos ← pos + 1
  sinon
    échanger tab[pos] et tab[pos-1]
    pos ← pos - 1`,
    complexity: [
      { label: "Meilleur cas", value: "O(n)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n²)", cls: "tag-red" },
      { label: "Cas moyen", value: "O(n²)", cls: "tag-red" },
      { label: "Espace", value: "O(1)", cls: "tag-blue" },
    ],
    generate: gnomeSortSteps,
  },
  counting: {
    name: "Tri par dénombrement (Counting Sort)",
    description:
      "Le tri par dénombrement est un algorithme non-comparatif. Il compte le nombre d'occurrences de chaque valeur, puis reconstruit le tableau trié à partir de ces comptes. Très efficace pour les entiers dans un petit intervalle.",
    pseudo: `compter les occurrences dans count[]
calculer les positions cumulées
pour i de n-1 à 0
  output[count[tab[i]]-1] ← tab[i]
  count[tab[i]] ← count[tab[i]] - 1
copier output dans tab`,
    complexity: [
      { label: "Meilleur cas", value: "O(n+k)", cls: "tag-green" },
      { label: "Pire cas", value: "O(n+k)", cls: "tag-green" },
      { label: "Cas moyen", value: "O(n+k)", cls: "tag-green" },
      { label: "Espace", value: "O(n+k)", cls: "tag-orange" },
    ],
    generate: countingSortSteps,
  },
};

// ─── STEP GENERATORS ──────────────────────────────────────────────────────────
// Each generator returns an array of step objects:
// { arr, comparing:[], swapping:[], sorted:Set, pivot:number|null, message }

function cloneStep(
  arr,
  comparing = [],
  swapping = [],
  sorted = new Set(),
  pivot = null,
  message = "",
) {
  return {
    arr: [...arr],
    comparing,
    swapping,
    sorted: new Set(sorted),
    pivot,
    message,
  };
}

// BUBBLE SORT
function bubbleSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = new Set();
  let cmps = 0,
    swps = 0;

  steps.push(cloneStep(a, [], [], sorted, null, "Début du tri à bulles."));

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      cmps++;
      steps.push(
        cloneStep(
          a,
          [j, j + 1],
          [],
          sorted,
          null,
          `Comparaison de tab[${j}]=${a[j]} et tab[${j + 1}]=${a[j + 1]}. (cmp: ${cmps})`,
        ),
      );
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swps++;
        steps.push(
          cloneStep(
            a,
            [],
            [j, j + 1],
            sorted,
            null,
            `Échange : tab[${j}] ↔ tab[${j + 1}]. (éch: ${swps})`,
          ),
        );
      }
    }
    sorted.add(n - 1 - i);
    steps.push(
      cloneStep(
        a,
        [],
        [],
        sorted,
        null,
        `Élément tab[${n - 1 - i}]=${a[n - 1 - i]} est maintenant à sa place définitive.`,
      ),
    );
  }
  sorted.add(0);
  steps.push(cloneStep(a, [], [], sorted, null, "Tableau trié !"));
  return steps;
}

// SELECTION SORT
function selectionSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = new Set();
  let cmps = 0,
    swps = 0;

  steps.push(cloneStep(a, [], [], sorted, null, "Début du tri par sélection."));

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push(
      cloneStep(
        a,
        [minIdx],
        [],
        sorted,
        i,
        `Recherche du minimum à partir de l'indice ${i}.`,
      ),
    );
    for (let j = i + 1; j < n; j++) {
      cmps++;
      steps.push(
        cloneStep(
          a,
          [minIdx, j],
          [],
          sorted,
          i,
          `Comparaison tab[${j}]=${a[j]} et minimum actuel tab[${minIdx}]=${a[minIdx]}. (cmp: ${cmps})`,
        ),
      );
      if (a[j] < a[minIdx]) {
        minIdx = j;
        steps.push(
          cloneStep(
            a,
            [minIdx],
            [],
            sorted,
            i,
            `Nouveau minimum trouvé : tab[${minIdx}]=${a[minIdx]}.`,
          ),
        );
      }
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      swps++;
      steps.push(
        cloneStep(
          a,
          [],
          [i, minIdx],
          sorted,
          null,
          `Échange tab[${i}] ↔ tab[${minIdx}]. (éch: ${swps})`,
        ),
      );
    }
    sorted.add(i);
    steps.push(
      cloneStep(
        a,
        [],
        [],
        sorted,
        null,
        `Élément tab[${i}]=${a[i]} est à sa place définitive.`,
      ),
    );
  }
  sorted.add(n - 1);
  steps.push(cloneStep(a, [], [], sorted, null, "Tableau trié !"));
  return steps;
}

// INSERTION SORT
function insertionSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = new Set([0]);
  let cmps = 0,
    swps = 0;

  steps.push(cloneStep(a, [], [], sorted, null, "Début du tri par insertion."));

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    steps.push(
      cloneStep(
        a,
        [i],
        [],
        sorted,
        null,
        `Insertion de l'élément tab[${i}]=${key}.`,
      ),
    );
    while (j >= 0 && a[j] > key) {
      cmps++;
      steps.push(
        cloneStep(
          a,
          [j, j + 1],
          [],
          sorted,
          null,
          `tab[${j}]=${a[j]} > clé=${key}, décalage vers la droite. (cmp: ${cmps})`,
        ),
      );
      a[j + 1] = a[j];
      swps++;
      steps.push(
        cloneStep(
          a,
          [],
          [j, j + 1],
          sorted,
          null,
          `Décalage : tab[${j + 1}] ← tab[${j}]=${a[j + 1]}. (éch: ${swps})`,
        ),
      );
      j--;
    }
    cmps++;
    a[j + 1] = key;
    sorted.add(i);
    steps.push(
      cloneStep(
        a,
        [],
        [],
        sorted,
        null,
        `Clé ${key} insérée à la position ${j + 1}. Partie triée : 0..${i}.`,
      ),
    );
  }
  steps.push(cloneStep(a, [], [], sorted, null, "Tableau trié !"));
  return steps;
}

// MERGE SORT
function mergeSortSteps(arr) {
  const steps = [];
  const a = [...arr];

  function merge(arr, left, mid, right) {
    const L = arr.slice(left, mid + 1);
    const R = arr.slice(mid + 1, right + 1);
    let i = 0,
      j = 0,
      k = left;
    while (i < L.length && j < R.length) {
      steps.push(
        cloneStep(
          [...arr],
          [left + i, mid + 1 + j],
          [],
          new Set(),
          null,
          `Fusion : comparaison L[${i}]=${L[i]} et R[${j}]=${R[j]}.`,
        ),
      );
      if (L[i] <= R[j]) {
        arr[k++] = L[i++];
      } else {
        arr[k++] = R[j++];
      }
      steps.push(
        cloneStep(
          [...arr],
          [],
          [k - 1],
          new Set(),
          null,
          `Placement de ${arr[k - 1]} à la position ${k - 1}.`,
        ),
      );
    }
    while (i < L.length) {
      arr[k++] = L[i++];
      steps.push(
        cloneStep(
          [...arr],
          [],
          [k - 1],
          new Set(),
          null,
          `Copie restante L : ${arr[k - 1]}.`,
        ),
      );
    }
    while (j < R.length) {
      arr[k++] = R[j++];
      steps.push(
        cloneStep(
          [...arr],
          [],
          [k - 1],
          new Set(),
          null,
          `Copie restante R : ${arr[k - 1]}.`,
        ),
      );
    }
  }

  function mergeSort(arr, left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    steps.push(
      cloneStep(
        [...arr],
        [],
        [],
        new Set(),
        null,
        `Division : [${left}..${mid}] et [${mid + 1}..${right}].`,
      ),
    );
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
  }

  steps.push(cloneStep(a, [], [], new Set(), null, "Début du tri fusion."));
  mergeSort(a, 0, a.length - 1);
  const allSorted = new Set(a.map((_, i) => i));
  steps.push(cloneStep(a, [], [], allSorted, null, "Tableau trié !"));
  return steps;
}

// QUICK SORT
function quickSortSteps(arr) {
  const steps = [];
  const a = [...arr];

  function partition(arr, low, high) {
    const pivot = arr[high];
    steps.push(
      cloneStep(
        [...arr],
        [],
        [],
        new Set(),
        high,
        `Pivot choisi : tab[${high}]=${pivot}.`,
      ),
    );
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push(
        cloneStep(
          [...arr],
          [j, high],
          [],
          new Set(),
          high,
          `Comparaison tab[${j}]=${arr[j]} avec pivot=${pivot}.`,
        ),
      );
      if (arr[j] <= pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          steps.push(
            cloneStep(
              [...arr],
              [],
              [i, j],
              new Set(),
              high,
              `Échange tab[${i}] ↔ tab[${j}].`,
            ),
          );
        }
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    steps.push(
      cloneStep(
        [...arr],
        [],
        [i + 1, high],
        new Set(),
        null,
        `Pivot ${pivot} placé à sa position finale : ${i + 1}.`,
      ),
    );
    return i + 1;
  }

  function quickSort(arr, low, high) {
    if (low < high) {
      const pi = partition(arr, low, high);
      quickSort(arr, low, pi - 1);
      quickSort(arr, pi + 1, high);
    }
  }

  steps.push(cloneStep(a, [], [], new Set(), null, "Début du tri rapide."));
  quickSort(a, 0, a.length - 1);
  const allSorted = new Set(a.map((_, i) => i));
  steps.push(cloneStep(a, [], [], allSorted, null, "Tableau trié !"));
  return steps;
}

// HEAP SORT
function heapSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = new Set();

  function heapify(arr, n, i) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < n) {
      steps.push(
        cloneStep(
          [...arr],
          [largest, l],
          [],
          new Set(sorted),
          null,
          `Comparaison nœud ${i}=${arr[i]} et fils gauche ${l}=${arr[l]}.`,
        ),
      );
      if (arr[l] > arr[largest]) largest = l;
    }
    if (r < n) {
      steps.push(
        cloneStep(
          [...arr],
          [largest, r],
          [],
          new Set(sorted),
          null,
          `Comparaison nœud ${largest}=${arr[largest]} et fils droit ${r}=${arr[r]}.`,
        ),
      );
      if (arr[r] > arr[largest]) largest = r;
    }
    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      steps.push(
        cloneStep(
          [...arr],
          [],
          [i, largest],
          new Set(sorted),
          null,
          `Échange tab[${i}] ↔ tab[${largest}] pour maintenir le tas.`,
        ),
      );
      heapify(arr, n, largest);
    }
  }

  steps.push(cloneStep(a, [], [], sorted, null, "Construction du max-heap."));

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(a, n, i);
  steps.push(
    cloneStep(
      a,
      [],
      [],
      sorted,
      null,
      "Max-heap construit. Extraction des maximums.",
    ),
  );

  for (let i = n - 1; i > 0; i--) {
    steps.push(
      cloneStep(
        [...a],
        [0, i],
        [],
        new Set(sorted),
        null,
        `Échange de la racine (max=${a[0]}) avec tab[${i}]=${a[i]}.`,
      ),
    );
    [a[0], a[i]] = [a[i], a[0]];
    sorted.add(i);
    steps.push(
      cloneStep(
        [...a],
        [],
        [0, i],
        new Set(sorted),
        null,
        `tab[${i}]=${a[i]} est à sa place définitive.`,
      ),
    );
    heapify(a, i, 0);
  }
  sorted.add(0);
  steps.push(cloneStep(a, [], [], sorted, null, "Tableau trié !"));
  return steps;
}

// SHELL SORT
function shellSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = new Set();

  steps.push(cloneStep(a, [], [], sorted, null, "Début du tri de Shell."));

  let gap = Math.floor(n / 2);
  while (gap > 0) {
    steps.push(
      cloneStep([...a], [], [], sorted, null, `Écart (gap) actuel : ${gap}.`),
    );
    for (let i = gap; i < n; i++) {
      const key = a[i];
      let j = i;
      steps.push(
        cloneStep(
          [...a],
          [i],
          [],
          sorted,
          null,
          `Insertion avec gap=${gap} : clé tab[${i}]=${key}.`,
        ),
      );
      while (j >= gap && a[j - gap] > key) {
        steps.push(
          cloneStep(
            [...a],
            [j - gap, j],
            [],
            sorted,
            null,
            `tab[${j - gap}]=${a[j - gap]} > clé=${key}, décalage.`,
          ),
        );
        a[j] = a[j - gap];
        steps.push(
          cloneStep(
            [...a],
            [],
            [j - gap, j],
            sorted,
            null,
            `tab[${j}] ← tab[${j - gap}]=${a[j]}.`,
          ),
        );
        j -= gap;
      }
      a[j] = key;
      steps.push(
        cloneStep(
          [...a],
          [],
          [],
          sorted,
          null,
          `Clé ${key} insérée à la position ${j}.`,
        ),
      );
    }
    gap = Math.floor(gap / 2);
  }

  const allSorted = new Set(a.map((_, i) => i));
  steps.push(cloneStep(a, [], [], allSorted, null, "Tableau trié !"));
  return steps;
}

// COCKTAIL SORT
function cocktailSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = new Set();
  let cmps = 0,
    swps = 0;

  steps.push(
    cloneStep(
      a,
      [],
      [],
      sorted,
      null,
      "Début du tri cocktail (bidirectionnel).",
    ),
  );

  let start = 0,
    end = n - 1;
  let swapped = true;

  while (swapped && start < end) {
    swapped = false;
    // Passe gauche → droite
    for (let i = start; i < end; i++) {
      cmps++;
      steps.push(
        cloneStep(
          [...a],
          [i, i + 1],
          [],
          sorted,
          null,
          `→ Comparaison tab[${i}]=${a[i]} et tab[${i + 1}]=${a[i + 1]}. (cmp: ${cmps})`,
        ),
      );
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swps++;
        swapped = true;
        steps.push(
          cloneStep(
            [...a],
            [],
            [i, i + 1],
            sorted,
            null,
            `Échange tab[${i}] ↔ tab[${i + 1}]. (éch: ${swps})`,
          ),
        );
      }
    }
    sorted.add(end);
    end--;
    steps.push(
      cloneStep(
        [...a],
        [],
        [],
        sorted,
        null,
        `Fin de passe →, élément ${a[end + 1]} placé.`,
      ),
    );
    if (!swapped) break;
    swapped = false;
    // Passe droite → gauche
    for (let i = end; i > start; i--) {
      cmps++;
      steps.push(
        cloneStep(
          [...a],
          [i - 1, i],
          [],
          sorted,
          null,
          `← Comparaison tab[${i - 1}]=${a[i - 1]} et tab[${i}]=${a[i]}. (cmp: ${cmps})`,
        ),
      );
      if (a[i - 1] > a[i]) {
        [a[i - 1], a[i]] = [a[i], a[i - 1]];
        swps++;
        swapped = true;
        steps.push(
          cloneStep(
            [...a],
            [],
            [i - 1, i],
            sorted,
            null,
            `Échange tab[${i - 1}] ↔ tab[${i}]. (éch: ${swps})`,
          ),
        );
      }
    }
    sorted.add(start);
    start++;
    steps.push(
      cloneStep(
        [...a],
        [],
        [],
        sorted,
        null,
        `Fin de passe ←, élément ${a[start - 1]} placé.`,
      ),
    );
  }

  const allSorted = new Set(a.map((_, i) => i));
  steps.push(cloneStep(a, [], [], allSorted, null, "Tableau trié !"));
  return steps;
}

// COMB SORT
function combSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const SHRINK = 1.3;

  steps.push(cloneStep(a, [], [], new Set(), null, "Début du tri à peigne."));

  let gap = n;
  let sorted = false;

  while (!sorted) {
    gap = Math.floor(gap / SHRINK);
    if (gap <= 1) {
      gap = 1;
      sorted = true;
    }
    steps.push(
      cloneStep(
        [...a],
        [],
        [],
        new Set(),
        null,
        `Écart (gap) actuel : ${gap}.`,
      ),
    );
    for (let i = 0; i + gap < n; i++) {
      steps.push(
        cloneStep(
          [...a],
          [i, i + gap],
          [],
          new Set(),
          null,
          `Comparaison tab[${i}]=${a[i]} et tab[${i + gap}]=${a[i + gap]}.`,
        ),
      );
      if (a[i] > a[i + gap]) {
        [a[i], a[i + gap]] = [a[i + gap], a[i]];
        sorted = false;
        steps.push(
          cloneStep(
            [...a],
            [],
            [i, i + gap],
            new Set(),
            null,
            `Échange tab[${i}] ↔ tab[${i + gap}].`,
          ),
        );
      }
    }
  }

  const allSorted = new Set(a.map((_, i) => i));
  steps.push(cloneStep(a, [], [], allSorted, null, "Tableau trié !"));
  return steps;
}

// GNOME SORT
function gnomeSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = new Set();
  let pos = 0;
  let swps = 0;

  steps.push(cloneStep(a, [], [], sorted, null, "Début du tri gnome."));

  while (pos < n) {
    if (pos === 0 || a[pos] >= a[pos - 1]) {
      steps.push(
        cloneStep(
          [...a],
          [pos],
          [],
          sorted,
          null,
          `Position ${pos} : tab[${pos}]=${a[pos]} est en ordre, avancer.`,
        ),
      );
      pos++;
    } else {
      steps.push(
        cloneStep(
          [...a],
          [pos - 1, pos],
          [],
          sorted,
          null,
          `Position ${pos} : tab[${pos - 1}]=${a[pos - 1]} > tab[${pos}]=${a[pos]}, reculer.`,
        ),
      );
      [a[pos], a[pos - 1]] = [a[pos - 1], a[pos]];
      swps++;
      steps.push(
        cloneStep(
          [...a],
          [],
          [pos - 1, pos],
          sorted,
          null,
          `Échange tab[${pos - 1}] ↔ tab[${pos}]. (éch: ${swps})`,
        ),
      );
      pos--;
    }
  }

  const allSorted = new Set(a.map((_, i) => i));
  steps.push(cloneStep(a, [], [], allSorted, null, "Tableau trié !"));
  return steps;
}

// COUNTING SORT
function countingSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const max = Math.max(...a);
  const min = Math.min(...a);
  const range = max - min + 1;

  steps.push(
    cloneStep(
      a,
      [],
      [],
      new Set(),
      null,
      `Début du tri par dénombrement. Valeurs entre ${min} et ${max}.`,
    ),
  );

  // Count
  const count = new Array(range).fill(0);
  for (let i = 0; i < n; i++) {
    count[a[i] - min]++;
    steps.push(
      cloneStep(
        [...a],
        [i],
        [],
        new Set(),
        null,
        `Comptage : count[${a[i]}]++ = ${count[a[i] - min]}.`,
      ),
    );
  }

  // Cumulate
  for (let i = 1; i < range; i++) count[i] += count[i - 1];
  steps.push(
    cloneStep(
      [...a],
      [],
      [],
      new Set(),
      null,
      "Calcul des positions cumulées.",
    ),
  );

  // Build output
  const output = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const pos = count[a[i] - min] - 1;
    output[pos] = a[i];
    count[a[i] - min]--;
    steps.push(
      cloneStep(
        [...output.map((v) => v ?? 0)],
        [i],
        [pos],
        new Set(),
        null,
        `Placement de ${a[i]} à la position ${pos}.`,
      ),
    );
  }

  // Copy back
  for (let i = 0; i < n; i++) a[i] = output[i];
  const allSorted = new Set(a.map((_, i) => i));
  steps.push(cloneStep(a, [], [], allSorted, null, "Tableau trié !"));
  return steps;
}

// ─── DATA GENERATORS ──────────────────────────────────────────────────────────

function generateData(type, size) {
  const arr = Array.from({ length: size }, (_, i) => i + 1);
  switch (type) {
    case "random":
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    case "nearly": {
      // shuffle only a few pairs
      const swaps = Math.max(1, Math.floor(size * 0.1));
      for (let k = 0; k < swaps; k++) {
        const i = Math.floor(Math.random() * size);
        const j = Math.floor(Math.random() * size);
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    case "sorted":
      return arr;
    case "reversed":
      return arr.reverse();
    default:
      return arr;
  }
}

// ─── APP STATE ────────────────────────────────────────────────────────────────

const state = {
  algo: "bubble",
  dataType: "random",
  size: 20,
  speed: 3, // 1-5
  steps: [],
  currentStep: 0,
  playing: false,
  timer: null,
  showValues: true,
  showIndices: false,
};

const SPEEDS = [1200, 600, 280, 120, 40]; // ms per step (index 0=very slow, 4=very fast)
const SPEED_LABELS = [
  "Très lente",
  "Lente",
  "Moyenne",
  "Rapide",
  "Très rapide",
];

// ─── DOM REFS ─────────────────────────────────────────────────────────────────

const $ = (id) => document.getElementById(id);

const algoSelect = $("algoSelect");
const sizeSlider = $("sizeSlider");
const sizeVal = $("sizeVal");
const speedSlider = $("speedSlider");
const speedLabel = $("speedLabel");
const showValuesCB = $("showValues");
const showIndicesCB = $("showIndices");
const darkModeCB = $("darkMode");
const resetBtn = $("resetBtn");
const barsContainer = $("barsContainer");
const xAxis = $("xAxis");
const algoTitle = $("algoTitle");
const stepInfo = $("stepInfo");
const progressBar = $("progressBar");
const cmpCount = $("cmpCount");
const swpCount = $("swpCount");
const messageBar = $("messageBar");
const algoDesc = $("algoDesc");
const algoPseudo = $("algoPseudo");
const algoComplexity = $("algoComplexity");
const btnBegin = $("btnBegin");
const btnPrev = $("btnPrev");
const btnPlay = $("btnPlay");
const btnNext = $("btnNext");
const btnEnd = $("btnEnd");
const playIcon = $("playIcon");
const pauseIcon = $("pauseIcon");
const playLabel = $("playLabel");

// ─── RENDER ───────────────────────────────────────────────────────────────────

function renderStep(stepIdx) {
  if (!state.steps.length) return;
  stepIdx = Math.max(0, Math.min(stepIdx, state.steps.length - 1));
  state.currentStep = stepIdx;

  const step = state.steps[stepIdx];
  const { arr, comparing, swapping, sorted, pivot, message } = step;

  // Stats
  stepInfo.textContent = `${stepIdx + 1} / ${state.steps.length}`;
  progressBar.style.width = `${((stepIdx + 1) / state.steps.length) * 100}%`;
  messageBar.textContent = message || "";

  // Count comparisons/swaps up to current step
  let cmps = 0,
    swps = 0;
  for (let s = 1; s <= stepIdx; s++) {
    if (state.steps[s].comparing.length) cmps++;
    if (state.steps[s].swapping.length) swps++;
  }
  cmpCount.textContent = cmps;
  swpCount.textContent = swps;

  // Bars
  const maxVal = Math.max(...arr);
  const containerH = barsContainer.clientHeight || 300;

  barsContainer.innerHTML = "";
  xAxis.innerHTML = "";

  arr.forEach((val, i) => {
    const barH = Math.max(4, Math.floor((val / maxVal) * (containerH - 28)));

    const wrap = document.createElement("div");
    wrap.className = "bar-wrap";

    if (state.showValues) {
      const label = document.createElement("div");
      label.className = "bar-value";
      label.textContent = arr.length <= 40 ? val : "";
      wrap.appendChild(label);
    }

    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = barH + "px";

    if (sorted.has(i)) bar.classList.add("sorted");
    else if (swapping.includes(i)) bar.classList.add("swapping");
    else if (comparing.includes(i)) bar.classList.add("comparing");
    else if (pivot === i) bar.classList.add("pivot");

    wrap.appendChild(bar);
    barsContainer.appendChild(wrap);

    if (state.showIndices) {
      const xl = document.createElement("div");
      xl.className = "x-label";
      xl.textContent = arr.length <= 40 ? i : "";
      xAxis.appendChild(xl);
    }
  });

  // Button states
  btnBegin.disabled = stepIdx === 0;
  btnPrev.disabled = stepIdx === 0;
  btnNext.disabled = stepIdx >= state.steps.length - 1;
  btnEnd.disabled = stepIdx >= state.steps.length - 1;
}

// ─── PLAYBACK ─────────────────────────────────────────────────────────────────

function setPlaying(val) {
  state.playing = val;
  playIcon.style.display = val ? "none" : "";
  pauseIcon.style.display = val ? "" : "none";
  playLabel.textContent = val ? "Pause" : "Lecture";
}

function play() {
  if (state.currentStep >= state.steps.length - 1) {
    state.currentStep = 0;
  }
  setPlaying(true);
  scheduleNext();
}

function pause() {
  setPlaying(false);
  if (state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
  }
}

function scheduleNext() {
  if (!state.playing) return;
  const delay = SPEEDS[state.speed - 1];
  state.timer = setTimeout(() => {
    if (state.currentStep >= state.steps.length - 1) {
      pause();
      return;
    }
    renderStep(state.currentStep + 1);
    scheduleNext();
  }, delay);
}

function togglePlay() {
  if (state.playing) pause();
  else play();
}

// ─── INIT ─────────────────────────────────────────────────────────────────────

function initAlgo() {
  if (state.playing) pause();

  const meta = ALGORITHMS[state.algo];
  algoTitle.textContent = meta.name;
  algoDesc.textContent = meta.description;
  algoPseudo.textContent = meta.pseudo;

  algoComplexity.innerHTML = meta.complexity
    .map(
      (c) =>
        `<li><span>${c.label} :</span> <span class="tag ${c.cls}">${c.value}</span></li>`,
    )
    .join("");

  const data = generateData(state.dataType, state.size);
  state.steps = meta.generate(data);
  state.currentStep = 0;
  renderStep(0);
  setPlaying(false);
}

// ─── EVENT LISTENERS ──────────────────────────────────────────────────────────

algoSelect.addEventListener("change", () => {
  state.algo = algoSelect.value;
  initAlgo();
});

sizeSlider.addEventListener("input", () => {
  state.size = Number(sizeSlider.value);
  sizeVal.textContent = state.size;
  initAlgo();
});

speedSlider.addEventListener("input", () => {
  state.speed = Number(speedSlider.value);
  speedLabel.textContent = SPEED_LABELS[state.speed - 1];
});

document.querySelectorAll(".data-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".data-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.dataType = btn.dataset.type;
    initAlgo();
  });
});

showValuesCB.addEventListener("change", () => {
  state.showValues = showValuesCB.checked;
  renderStep(state.currentStep);
});

showIndicesCB.addEventListener("change", () => {
  state.showIndices = showIndicesCB.checked;
  renderStep(state.currentStep);
});

darkModeCB.addEventListener("change", () => {
  document.body.classList.toggle("dark", darkModeCB.checked);
  document.body.classList.toggle("light", !darkModeCB.checked);
});

resetBtn.addEventListener("click", initAlgo);

btnPlay.addEventListener("click", togglePlay);
btnBegin.addEventListener("click", () => {
  pause();
  renderStep(0);
});
btnEnd.addEventListener("click", () => {
  pause();
  renderStep(state.steps.length - 1);
});
btnNext.addEventListener("click", () => {
  pause();
  renderStep(state.currentStep + 1);
});
btnPrev.addEventListener("click", () => {
  pause();
  renderStep(state.currentStep - 1);
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
  switch (e.key) {
    case " ":
    case "k":
      e.preventDefault();
      togglePlay();
      break;
    case "ArrowRight":
    case "l":
      pause();
      renderStep(state.currentStep + 1);
      break;
    case "ArrowLeft":
    case "j":
      pause();
      renderStep(state.currentStep - 1);
      break;
    case "Home":
      pause();
      renderStep(0);
      break;
    case "End":
      pause();
      renderStep(state.steps.length - 1);
      break;
  }
});

// Resize observer to re-render bars when chart resizes
const resizeObs = new ResizeObserver(() => renderStep(state.currentStep));
resizeObs.observe(barsContainer);

// ─── BOOTSTRAP ────────────────────────────────────────────────────────────────
initAlgo();
