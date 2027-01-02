#!/usr/bin/env python3
"""Génère cours.js et quiz-data.js à partir du dossier cours/.

Usage : python3 outils/generer.py <dossier-source> <dossier-sortie>

Arborescence lue :
  cours/<classe>/<matiere>/<NN-Titre du chapitre>/<fichiers>
  classe  : cap, seconde, premiere, terminale
  matiere : maths, sciences
Fichiers reconnus par leur nom : cours, exercices, corrige, quiz (.txt), video (.txt), simulation (.txt)
"""
import json
import os
import re
import sys
import unicodedata
from urllib.parse import quote

SRC = sys.argv[1] if len(sys.argv) > 1 else "."
OUT = sys.argv[2] if len(sys.argv) > 2 else "."
RACINE = os.path.join(SRC, "cours")

CLASSES = [
    ("cap", "CAP", "Maths et physique-chimie pour le CAP."),
    ("seconde", "2nde Bac Pro", "Maths et physique-chimie pour la classe de seconde professionnelle."),
    ("premiere", "1ère Bac Pro", "Maths et physique-chimie pour la classe de première professionnelle."),
    ("terminale", "Terminale Bac Pro", "Maths et physique-chimie pour la préparation du baccalauréat professionnel."),
]
MATIERES = [("maths", "Mathématiques"), ("sciences", "Physique-Chimie")]
NUMEROTE = {("premiere", "maths")}

# (type, préfixes de nom de fichier reconnus, libellé), dans l'ordre d'affichage
TYPES = [
    ("cours", ("cours",), "Cours"),
    ("exercices", ("exercices", "exercice"), "Exercices"),
    ("quiz", ("quiz",), "Quiz"),
    ("corrige", ("corriges", "corrige", "correction"), "Corrigé"),
    ("video", ("videos", "video"), "Vidéo"),
    ("simulation", ("simulations", "simulation"), "Simulation"),
]
LIBELLES = {t: l for t, _, l in TYPES}

erreurs = []
avertissements = []
images_utilisees = set()


def nfc(s):
    return unicodedata.normalize("NFC", s)


def norm(s):
    s = unicodedata.normalize("NFD", s)
    return "".join(c for c in s if not unicodedata.combining(c)).lower()


def erreur(chemin, msg, ligne=None):
    suffixe = f",line={ligne}" if ligne else ""
    print(f"::error file={chemin}{suffixe}::{msg}")
    erreurs.append(msg)


def avert(chemin, msg):
    print(f"::warning file={chemin}::{msg}")
    avertissements.append(msg)


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", norm(s)).strip("-")


def lire_texte(chemin):
    with open(chemin, encoding="utf-8-sig") as f:
        return f.read()


EXT_IMAGES = (".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg")


def resoudre_image(nom, dossier, rel, no):
    """Renvoie l'adresse d'une image du quiz (fichier du chapitre ou lien https), ou None."""
    nom = nfc(nom.strip())
    if re.match(r"^https?://\S+$", nom):
        return nom
    chemin = os.path.join(dossier, nom)
    if os.path.splitext(nom)[1].lower() not in EXT_IMAGES:
        erreur(rel, f"Ligne {no} : « {nom} » n'est pas une image (png, jpg, jpeg, gif, webp, svg).", no)
        return None
    if not os.path.isfile(chemin):
        erreur(rel, f"Ligne {no} : l'image « {nom} » est introuvable dans le dossier du chapitre (vérifie le nom, majuscules comprises).", no)
        return None
    images_utilisees.add(os.path.abspath(chemin))
    return quote(os.path.relpath(chemin, SRC).replace(os.sep, "/"), safe="/")


def analyser_quiz(chemin, rel, titre_defaut):
    """Format : « 1. Question », options « a) texte » (la bonne précédée de *), « Explication: ... »."""
    lignes = lire_texte(chemin).replace("\r", "").split("\n")
    titre = titre_defaut
    questions = []
    cur = None
    zone = None  # "q", "opt" ou "expl" : où rattacher une ligne de continuation
    dossier = os.path.dirname(chemin)

    for no, brut in enumerate(lignes, 1):
        s = brut.strip()
        if not s:
            continue
        if cur is None and re.match(r"^titre\s*:", norm(s)):
            titre = nfc(s.split(":", 1)[1].strip()) or titre_defaut
            continue
        m_q = re.match(r"^(\d+)\s*[.)]\s*(.+)$", s)
        m_opt = re.match(r"^(\*?)\s*([a-fA-F])\s*[.)]\s*(.+)$", s)
        m_exp = re.match(r"^(explication|explanation)\s*:", norm(s))
        m_img = re.match(r"^image\s*:\s*(\S.*)$", s, re.I)
        if m_q:
            cur = {"q": nfc(m_q.group(2).strip()), "choix": [], "images": [], "bonnes": [], "explication": "",
                   "image": "", "imageExplication": "", "ligne": no}
            questions.append(cur)
            zone = "q"
        elif cur is None:
            erreur(rel, f"Ligne {no} : le quiz doit commencer par « Titre: ... » (facultatif) puis « 1. Question ».", no)
        elif m_img and zone in ("q", "expl"):
            url = resoudre_image(m_img.group(1), dossier, rel, no)
            if url:
                cur["image" if zone == "q" else "imageExplication"] = url
        elif m_img:
            erreur(rel, f"Ligne {no} : « Image: » se place juste après la question, après « Explication: », ou à la place du texte d'une réponse (ex. « b) Image: schema.png »).", no)
        elif m_opt and zone in ("q", "opt"):
            if m_opt.group(1):
                cur["bonnes"].append(len(cur["choix"]))
            texte = nfc(m_opt.group(3).strip())
            m_ci = re.match(r"^image\s*:\s*(\S.*)$", texte, re.I)
            if m_ci:
                cur["images"].append(resoudre_image(m_ci.group(1), dossier, rel, no) or "")
                texte = ""
            else:
                cur["images"].append("")
            cur["choix"].append(texte)
            zone = "opt"
        elif m_exp:
            cur["explication"] = nfc(s.split(":", 1)[1].strip())
            zone = "expl"
        elif zone == "expl":
            cur["explication"] = (cur["explication"] + " " + nfc(s)).strip()
        elif zone == "q":
            cur["q"] = (cur["q"] + " " + nfc(s)).strip()
        else:
            erreur(rel, f"Ligne {no} non comprise : « {s[:60]} ».", no)

    if not questions:
        erreur(rel, "Aucune question trouvée dans le quiz.")
    resultat = []
    for i, q in enumerate(questions, 1):
        if len(q["choix"]) < 2:
            erreur(rel, f"Question {i} : il faut au moins 2 réponses (a), b), ...).", q["ligne"])
        elif len(q["bonnes"]) != 1:
            erreur(rel, f"Question {i} : il faut marquer exactement UNE bonne réponse avec * (ex. « *c) ... »).", q["ligne"])
        else:
            item = {"q": q["q"], "choix": q["choix"], "bonne": q["bonnes"][0], "explication": q["explication"]}
            if q["image"]:
                item["image"] = q["image"]
            if any(q["images"]):
                item["images"] = q["images"]
            if q["imageExplication"]:
                item["imageExplication"] = q["imageExplication"]
            resultat.append(item)
    return titre, resultat


def tri_naturel(nom):
    """quiz, quiz-2, quiz-3, quiz-10 (et non quiz-10 avant quiz-3)."""
    sans_separateurs = re.sub(r"[^a-z0-9]+", "", norm(os.path.splitext(nom)[0]))
    return [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", sans_separateurs)]


def type_du_fichier(stem):
    n = norm(stem)
    for t, prefs, _ in TYPES:
        for p in prefs:
            if n.startswith(p):
                return t, p
    return None, ""


def ressources_chapitre(classe, titre_classe, matiere, dossier, titre_chap, num, quiz_out):
    chemin_dossier = os.path.join(RACINE, classe, matiere, dossier)
    trouves = []
    inconnus = []
    titres_quiz = {}
    for nom in sorted(os.listdir(chemin_dossier), key=tri_naturel):
        chemin = os.path.join(chemin_dossier, nom)
        rel = os.path.relpath(chemin, SRC).replace(os.sep, "/")
        if not os.path.isfile(chemin) or nom.startswith("."):
            continue
        stem, ext = os.path.splitext(nfc(nom))
        ext = ext.lower()
        if re.match(r"^lisez[-_ ]?moi", norm(stem)):
            continue
        type_, prefixe = type_du_fichier(stem)
        if not type_:
            inconnus.append((chemin, rel))
            continue
        reste = re.sub(r"[-_.\s]+", " ", stem[len(prefixe):]).strip()
        libelle = LIBELLES[type_] + (" – " + reste if reste else "")

        if type_ == "quiz":
            if ext != ".txt":
                avert(rel, "Le quiz doit être un fichier texte (quiz.txt). Fichier ignoré.")
                continue
            identifiant = "-".join(x for x in [classe, matiere, num or slug(titre_chap), slug(reste)] if x)
            if identifiant in quiz_out:
                n = 2
                while f"{identifiant}-v{n}" in quiz_out:
                    n += 1
                avert(rel, f"Ce quiz a un nom très proche d'un autre quiz du chapitre : renomme-le pour éviter la confusion (il est conservé sous le nom « {identifiant}-v{n} »).")
                identifiant = f"{identifiant}-v{n}"
            titre_quiz, questions = analyser_quiz(chemin, rel, f"Quiz : {titre_chap}")
            titres_quiz[identifiant] = titre_quiz
            if questions:
                quiz_out[identifiant] = {
                    "titre": titre_quiz,
                    "cle": classe,
                    "classe": titre_classe,
                    "retour": f"niveau-{classe}.html",
                    "questions": questions,
                }
                trouves.append((type_, libelle, f"quiz.html?id={identifiant}", identifiant))
        elif type_ in ("video", "simulation") and ext == ".txt":
            lignes = [l.strip() for l in lire_texte(chemin).splitlines() if l.strip()]
            titre_lien = next((nfc(l.split(":", 1)[1].strip()) for l in lignes if re.match(r"^titre\s*:", norm(l))), "")
            autres = [l for l in lignes if not re.match(r"^titre\s*:", norm(l))]
            url = autres[0] if autres else ""
            if len(autres) != 1 or not re.match(r"^https?://\S+$", url):
                erreur(rel, "Ce fichier doit contenir un seul lien complet commençant par https:// (et, si tu veux, une ligne « Titre: ... »).")
                continue
            if titre_lien:
                libelle = titre_lien
            trouves.append((type_, libelle, url, None))
        elif ext == ".txt":
            avert(rel, "Les fichiers .txt ne sont pas affichés ici (sauf quiz.txt, video.txt, simulation.txt). Fichier ignoré.")
        else:
            trouves.append((type_, libelle, quote(rel, safe="/"), None))

    # Les images citées dans un quiz ne sont pas des documents à afficher : pas d'avertissement pour elles
    for chemin, rel in inconnus:
        if os.path.abspath(chemin) not in images_utilisees:
            avert(rel, "Fichier ignoré : son nom doit commencer par cours, exercices, corrige, quiz, video ou simulation (ou être une image citée dans quiz.txt).")

    ordre = {t: i for i, (t, _, _) in enumerate(TYPES)}
    trouves.sort(key=lambda r: ordre[r[0]])
    # Plusieurs quiz : chaque bouton porte le titre écrit dans le fichier (« Titre: ... »), sinon « Quiz – 2 », « Quiz – 3 »
    nb_quiz = sum(1 for r in trouves if r[0] == "quiz")
    from collections import Counter
    frequence = Counter(titres_quiz.values())
    resultat = []
    for t, l, u, ident in trouves:
        titre_q = titres_quiz.get(ident) if ident else None
        if titre_q and nb_quiz > 1 and titre_q != f"Quiz : {titre_chap}" and frequence[titre_q] == 1:
            l = titre_q
        resultat.append({"type": t, "label": l, "url": u})
    return resultat


def cle_tri(d):
    m = re.match(r"^(\d+)", d)
    return (0, int(m.group(1)), norm(d)) if m else (1, 0, norm(d))


def main():
    cours = {}
    quiz = {}
    for cle, titre, desc in CLASSES:
        matieres = {}
        for mat, titre_mat in MATIERES:
            base = os.path.join(RACINE, cle, mat)
            chapitres = []
            if os.path.isdir(base):
                dossiers = [d for d in os.listdir(base) if os.path.isdir(os.path.join(base, d)) and not d.startswith(".")]
                for d in sorted(dossiers, key=cle_tri):
                    m = re.match(r"^(\d+)[\s._-]*(.*)$", nfc(d))
                    num, titre_chap = (m.group(1), m.group(2).strip()) if m and m.group(2).strip() else (None, nfc(d))
                    res = ressources_chapitre(cle, titre, mat, d, titre_chap, num, quiz)
                    chapitre = {"titre": titre_chap}
                    if res:
                        chapitre["ressources"] = res
                    chapitres.append(chapitre)
            entree = {"titre": titre_mat, "chapitres": chapitres}
            if (cle, mat) in NUMEROTE:
                entree["numerote"] = True
            matieres[mat] = entree
        cours[cle] = {"titre": titre, "description": desc, "matieres": matieres}

    en_tete = "/* Fichier généré automatiquement par outils/generer.py : ne pas modifier. */\n"
    os.makedirs(OUT, exist_ok=True)
    for nom, variable, contenu in (("cours.js", "COURS", cours), ("quiz-data.js", "QUIZ", quiz)):
        with open(os.path.join(OUT, nom), "w", encoding="utf-8") as f:
            f.write(en_tete + f"window.{variable} = " + json.dumps(contenu, ensure_ascii=False, indent=1).replace("</", "<\\/") + ";\n")

    nb_chap = sum(len(m["chapitres"]) for c in cours.values() for m in c["matieres"].values())
    nb_res = sum(len(ch.get("ressources", [])) for c in cours.values() for m in c["matieres"].values() for ch in m["chapitres"])
    print(f"{nb_chap} chapitres, {nb_res} ressources, {len(quiz)} quiz, {len(avertissements)} avertissement(s), {len(erreurs)} erreur(s).")
    if erreurs:
        sys.exit(1)


main()
