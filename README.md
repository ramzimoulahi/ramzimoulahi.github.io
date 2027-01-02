# Site de cours – Ramzi Moulahi

Ce dépôt contient le site **https://ramzimoulahi.github.io**.
Pour ajouter ou modifier des cours, **il n'y a aucun code à toucher** : il suffit de déposer des fichiers dans les bons dossiers. Le site se met à jour tout seul en 1 à 3 minutes.

---

## 1. Où sont les cours ?

Tout est dans le dossier **`cours`**, rangé ainsi :

```
cours
 └─ premiere
     └─ maths
         └─ 01-Suites numériques
             ├─ cours.pdf
             ├─ exercices.pdf
             ├─ corrige.pdf
             ├─ quiz.txt
             └─ video.txt
```

- Le **numéro** au début du nom du dossier (`01-`, `02-`…) donne l'**ordre** des chapitres.
- Le **titre** après le numéro est celui qui s'affiche sur le site.
- Les dossiers de tous les chapitres sont déjà créés. Chacun contient un fichier `LISEZ-MOI.txt` (ignoré par le site).

## 2. Ajouter un cours, des exercices, un corrigé…

1. Va sur le dépôt : https://github.com/ramzimoulahi/ramzimoulahi.github.io
2. Clique sur **cours**, puis la classe, la matière, et enfin le **dossier du chapitre**.
3. Clique sur **Add file → Upload files**.
4. Glisse tes fichiers, puis clique sur le bouton vert **Commit changes**.
5. Attends 1 à 3 minutes, puis recharge le site avec `Ctrl+F5`.

Le **nom du fichier** décide du bouton qui apparaît sur le site :

| Le nom commence par… | Bouton affiché | Type de fichier |
|---|---|---|
| `cours` | 📄 Cours | PDF, Word, PowerPoint, image… |
| `exercices` | ✏️ Exercices | PDF, Word… |
| `corrige` | ✅ Corrigé | PDF, Word… |
| `quiz` | 🎯 Quiz | fichier texte **quiz.txt** (voir §4) |
| `video` | 🎬 Vidéo | fichier texte **video.txt** avec le lien (voir §5) |
| `simulation` | 🧪 Simulation | fichier texte **simulation.txt** avec le lien (voir §5) |

- **Plusieurs fichiers du même type** : ajoute-les un par un, chacun donne son propre bouton, dans l'ordre naturel des noms. Exemples : `cours.pdf`, `cours-2.pdf`, `exercices.pdf`, `exercices-2.pdf`, `corrige.pdf`, `corrige-2.pdf`. Les boutons s'appellent « Cours », « Cours – 2 », « Exercices – 2 »… Tu peux aussi écrire un mot parlant : `exercices-somme.pdf` donne « Exercices – somme ».
- Tu peux déposer les fichiers quand tu veux, un à la fois : les anciens ne changent pas.
- Un chapitre **sans aucun fichier** affiche « Bientôt disponible ».
- Évite les accents et les espaces dans les **noms de fichiers** (`exercices.pdf` et non `Exercices élève.pdf`), surtout le début du nom.

## 3. Remplacer ou supprimer un fichier

- **Remplacer** : dépose un fichier portant exactement le même nom dans le même dossier. Il remplace l'ancien.
- **Supprimer** : ouvre le fichier sur GitHub, clique sur les **trois points ⋯** en haut à droite, puis **Delete file**, puis **Commit changes**.

## 4. Ajouter un quiz (fichier `quiz.txt`)

Crée un fichier texte (Bloc-notes) nommé **`quiz.txt`**, enregistré en **UTF-8**, puis dépose-le dans le dossier du chapitre.

```
Titre: Quiz : les suites arithmétiques

1. Laquelle de ces suites est arithmétique ?
a) 3 ; 6 ; 12 ; 24
b) 1 ; 4 ; 9 ; 16
*c) 5 ; 9 ; 13 ; 17
d) 2 ; 3 ; 5 ; 8
Explication: On ajoute toujours 4.

2. Quelle est la raison de la suite 20 ; 17 ; 14 ; 11 ?
a) 3
*b) -3
c) -2
d) 20
Explication: r = 17 - 20 = -3.
```

Règles :
- Chaque question commence par un numéro : `1.`, `2.`, …
- Les réponses sont `a)`, `b)`, `c)`, `d)` (2 à 6 réponses).
- **Mets une étoile `*` devant la bonne réponse**, et une seule par question (`*c)`).
- `Explication:` est affichée à la fin dans la correction. La ligne `Titre:` est facultative.
- Le site mélange tout seul l'ordre des questions et des réponses, calcule le score (sur le nombre de questions) et affiche la correction. Les élèves peuvent recommencer autant de fois qu'ils veulent.
- Un exemple complet se trouve dans `cours/premiere/maths/01-Suites numériques/quiz.txt`.

### Plusieurs quiz dans un même chapitre

Dépose autant de fichiers que tu veux, dont le nom commence par `quiz` :

```
quiz.txt
quiz-2.txt
quiz-somme-des-termes.txt
```

- Chaque fichier donne **un bouton 🎯 Quiz** sur le site, dans l'ordre naturel des noms (`quiz`, `quiz-2`, `quiz-3`, …, `quiz-10`).
- Le texte du bouton est la ligne **`Titre:`** du fichier (par exemple `Titre: Quiz 2 : la somme des termes`). Sans `Titre:`, le bouton s'appelle « Quiz – 2 », « Quiz – somme des termes »…
- Donne un **titre différent** à chaque quiz pour que les élèves les distinguent.
- Chaque quiz a son propre score et sa propre correction.
- Les images d'un quiz se déposent dans le même dossier (voir ci-dessous) et peuvent être partagées entre plusieurs quiz.

### Ajouter des images dans un quiz

1. Dépose l'image (`.png`, `.jpg`, `.jpeg`, `.gif`, `.webp` ou `.svg`) **dans le même dossier que `quiz.txt`**, avec un nom simple et sans espace (par exemple `nuage1.png`). Les images citées dans le quiz n'affichent pas d'avertissement.
2. Dans `quiz.txt`, écris `Image:` suivi du nom exact du fichier, à l'un de ces endroits :

```
1. Quel nuage de points est représenté ci-dessous ?
Image: nuage1.png
a) Un nuage croissant
*b) Un nuage décroissant
Explication: La tendance descend.
Image: explication1.png

2. Quelle courbe est une droite ?
a) Image: courbe-a.png
*b) Image: courbe-b.png
c) Aucune des deux
```

- `Image: nuage1.png` juste après la question : image de la **question**.
- `Image: explication1.png` juste après `Explication:` : image de l'**explication**.
- `a) Image: courbe-a.png` : image à la place du texte d'une **réponse**.
- Une réponse peut être une image seule, ou un texte seul. Les majuscules du nom de fichier comptent (`Nuage.PNG` n'est pas `nuage.png`).
- Si une image est introuvable, l'onglet **Actions** affiche une croix rouge avec le nom de l'image et la ligne à corriger ; le site garde sa version précédente.

## 5. Ajouter une vidéo ou une simulation

Crée un fichier texte **`video.txt`** (ou `simulation.txt`) qui contient **le lien complet**, sur une ligne :

```
https://www.youtube.com/watch?v=XXXXXXXXXXX
```

Pour donner un titre au bouton, ajoute une ligne `Titre:` :

```
Titre: Tracer un nuage de points
https://www.youtube.com/watch?v=XXXXXXXXXXX
```

**Plusieurs vidéos ou simulations** : un fichier par lien (`video.txt`, `video-2.txt`, `simulation.txt`, `simulation-2.txt`…). Chaque fichier contient un seul lien. Sans `Titre:`, les boutons s'appellent « Vidéo », « Vidéo – 2 »…

## 6. Ajouter un nouveau chapitre

1. Ouvre le dossier de la matière (par exemple `cours` → `premiere` → `maths`).
2. Clique sur **Add file → Create new file**.
3. Dans le champ du nom, tape le dossier du nouveau chapitre suivi de `/LISEZ-MOI.txt`, par exemple : `10-Probabilités conditionnelles/LISEZ-MOI.txt`. Chaque `/` tapé crée un dossier.
4. Écris un mot dans le fichier (par exemple « chapitre »), puis clique sur **Commit changes**.
5. Ouvre le nouveau dossier et dépose ses fichiers avec **Add file → Upload files** (voir §2).

N'utilise pas de `:` dans le nom du dossier. Pour changer le titre ou l'ordre d'un chapitre, il faut renommer son dossier : demande de l'aide, car GitHub ne permet pas de renommer un dossier directement.

## 7. Et si ça ne marche pas ?

1. Ouvre l'onglet **Actions** du dépôt. La ligne du haut est ta dernière mise à jour.
   - ✅ coche verte : tout est bon, recharge le site avec `Ctrl+F5`.
   - 🟠 point orange : en cours, patiente quelques minutes.
   - ❌ croix rouge : clique dessus. Le message en rouge indique **le fichier et la ligne** à corriger (par exemple une étoile manquante dans `quiz.txt`). Corrige le fichier : une nouvelle mise à jour démarre toute seule.
2. Les messages en jaune (« Fichier ignoré ») ne bloquent rien : ils signalent un fichier dont le nom n'est pas reconnu.
3. Pendant une erreur, **le site reste en ligne** avec sa dernière version valide.
4. Pour relancer à la main : **Actions → Mise à jour du site → Run workflow**.

## Ce qu'il ne faut pas toucher

Les fichiers à la racine du dépôt (`index.html`, `main.js`, `style.css`…), le dossier `outils` et le dossier `.github` font fonctionner le site. Les cours se gèrent uniquement dans le dossier **`cours`**.
