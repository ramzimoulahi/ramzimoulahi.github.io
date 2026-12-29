# Site de cours – Ramzi Moulahi

Site statique (HTML/CSS/JS), sans outil à installer, gratuit sur GitHub Pages.

## Publier en 5 étapes

1. Créez un compte sur https://github.com
2. Créez un dépôt public nommé `NOM-UTILISATEUR.github.io` (ex. `ramzi-moulahi.github.io`).
3. Sur la page du dépôt : **Add file → Upload files**, glissez tout le contenu de ce dossier (pas le dossier lui-même), puis **Commit changes**.
4. **Settings → Pages** : Source = *Deploy from a branch*, branche `main`, dossier `/ (root)` → Save.
5. Après 1 à 2 minutes, le site est en ligne sur `https://NOM-UTILISATEUR.github.io`.

## Personnaliser

- **Photo** : remplacez `assets/ramzi.jpg` par une autre image du même nom.
- **Couleurs** : variables en haut de `css/style.css` (une couleur par classe, `.c-cap1`, `.c-cap2`, etc.).
- **Menu / pied de page / e-mail** : `js/main.js` (constante `EMAIL`), `contact.html` et `mentions-legales.html`.

## Ajouter un cours

1. Déposez le PDF dans le dossier `pdf/` (Add file → Upload files).
2. Ouvrez `data/cours.js`, trouvez le chapitre et ajoutez les liens
   (`cours`, `exercices`, `corrige`, `video`, `simulation`), par exemple :
   `cours: "pdf/cap1/proportionnalite.pdf"`.
3. Pour une vidéo : publiez-la sur YouTube (« non répertoriée » possible) et collez le lien dans `video`.

## Formulaire de contact (gratuit)

1. Créez un compte sur https://formspree.io et un nouveau formulaire avec votre e-mail.
2. Copiez l'identifiant (ex. `xyzabcd`) et mettez-le à la fin de l'adresse `https://formspree.io/f/...` dans `contact.html` (déjà fait pour `mrpkjvpj`).

## Tester en local

```
python3 -m http.server 8000
```
puis ouvrez http://localhost:8000
