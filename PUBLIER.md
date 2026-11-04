# Publier le site

Première mise en ligne : suis `COMMENCER-ICI.md`.
Ce fichier sert pour la suite : mises à jour et domaine personnalisé.

---

## Publier une mise à jour

1. Modifie la page dans `src/` (jamais les `.html` de la racine, qui sont régénérés)
2. Régénère :

```bash
python3 outils/build.py
```

3. GitHub Desktop : résumé → **Commit to main** → **Push origin**

Les chemins du site sont relatifs. La même version marche en double-clic, sur GitHub Pages et sur un vrai domaine : aucun script de déploiement à lancer.

---

## Ce qui est publié

```
index.html            Accueil
sejours.html          Les 3 séjours, prix 2/4/6 voyageurs, comparatif
maison.html           La coopérative, engagements, territoire
agences.html          Collection B2B, demande de grille NET
contact.html          Formulaire → WhatsApp ou e-mail
404.html              Page introuvable (servie par GitHub Pages)
sitemap.xml           Généré par le build
robots.txt            Généré par le build
.nojekyll             Indispensable sur GitHub Pages
assets/               CSS, JS, images (dont og-cover.jpg, 1200 × 630, pour les partages)
src/  outils/         Sources et générateur : publiés aussi, sans effet sur le site
```

---

## Le jour où le client a son domaine

Exemple avec `jnannarjiss.ma`.

**1. Changer l'adresse.** En haut de `outils/build.py` :

```python
SITE_URL = "https://jnannarjiss.ma/"
```

puis :

```bash
python3 outils/build.py
```

Le build met à jour les balises canonical et og, le sitemap, le robots.txt et la page 404. Il crée aussi le fichier `CNAME` que GitHub Pages attend. Commit + Push.

**2. Pointer le DNS** chez le registrar du domaine :

| Type | Nom | Valeur |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | cleis69.github.io |

**3. Sur GitHub, Settings → Pages** : renseigne le domaine personnalisé, puis coche *Enforce HTTPS* une fois le certificat émis (de quelques minutes à quelques heures).

---

## À faire avant de communiquer sur le site

- **Photos** : à remplacer par de vraies photos (voir `SITE.md`)
- **Faits à valider** avec la coopérative : « À 1 h de Marrakech », prix publics, ce qui est inclus
- **Mentions légales** : page à créer quand on connaît l'éditeur (statut de la coopérative, numéro d'agrément) et l'hébergeur
