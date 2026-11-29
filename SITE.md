# Jnan Narjiss — Site

Site vitrine de la Coopérative touristique Jnan Narjiss (Aghbalo, vallée de l’Ourika).
HTML/CSS/JS natif : **double-cliquez sur `index.html`**, rien à installer.
Seules les polices Google (Newsreader, Hanken Grotesk) se chargent en ligne. Sans connexion, le site s'affiche avec des polices de repli.

## Pages

| Page | Contenu |
|---|---|
| `index.html` | Accueil : héros, ancrage, manifeste « une personne + un lieu + un geste », 3 séjours, frise 4 jours, pourquoi nous, bloc agences |
| `sejours.html` | Les 3 fiches détaillées, grilles de prix, comparatif, conditions |
| `maison.html` | La coopérative, engagements, territoire |
| `agences.html` | Collection B2B, conditions, demande de grille NET |
| `contact.html` | Formulaire de demande, envoyé tout prêt sur WhatsApp ou par e-mail |

**Conversion :** tous les boutons mènent à WhatsApp (+212 624 487 810).
Le sélecteur **2 / 4 / 6 voyageurs** met à jour les prix et pré-remplit le message WhatsApp, et le choix est mémorisé d'une page à l'autre.
Sur mobile, une **barre de réservation** reste en bas de l'écran. Sur la page Séjours, elle affiche le séjour en cours de lecture et son prix.

## Direction visuelle : « Un même fil »

| | |
|---|---|
| Couleurs | jade `#173f37` (la vallée), neige `#eef0ea` (fond), narcisse `#f2b71f` (accent, le « narjiss » du nom), ardoise `#141c1a` (texte) |
| Polices | Gambetta (titres, avec sa vraie italique) et Switzer (texte, étiquettes, prix), chargées depuis Fontshare, gratuites pour un usage commercial |
| En-tête | transparent sur le héros, devient une capsule flottante au défilement. Bouton « Réserver » toujours visible sur ordinateur |
| Héros | titre sur trois lignes, puis l’horizon de l’Atlas (la crête panoramique) qui sort du vert. C’est aussi l’emplacement de la future vidéo d’ambiance |
| Signature | un fil jaune qui se dessine au défilement de l'accueil et passe derrière les cartes, comme un fil de tissage |
| Carte | le séjour signature tracé jour après jour sur un schéma (Aghbalo, Asni, Imlil, Marrakech), pas à l'échelle |

Le reste : choix guidé du séjour (« Vous cherchez… »), phrase-manifeste avec photos dans le texte, FAQ, données structurées (FAQ, hébergement, séjours) pour Google et les assistants IA, transitions entre pages. Les animations sont désactivées si le visiteur a réglé son appareil pour réduire les animations.

Pour déplacer le fil : les repères `<i class="tp" style="--x:…;--y:…">` dans `src/index.html` (position en % de la section, `--xm`/`--ym` pour mobile).

## Modifier le site

Les pages se modifient dans `src/` : en-tête, pied de page et `<head>` sont communs, dans `outils/partials/`.

```bash
python3 outils/build.py
```

Ne modifiez pas les `.html` de la racine : ils sont régénérés à chaque build.
Le build écrit aussi `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll` et, avec un vrai domaine, `CNAME`. L'adresse publique se règle dans `SITE_URL`, en haut de `outils/build.py`.

## Mise en ligne

Première publication : `COMMENCER-ICI.md`. Mises à jour et domaine : `PUBLIER.md`.

## Vidéos

Deux emplacements sont prêts sur l’accueil. Ils restent invisibles tant que le fichier n’existe pas :

| Fichier | Ce qui apparaît |
|---|---|
| `assets/video/bouchra.mp4` | section « Rencontrez Bouchra » : lecteur avec affiche, son, lecture au clic (format vertical ou horizontal détecté tout seul) |
| `assets/video/hero.mp4` | boucle muette dans l’horizon du héros, à la place du panorama |

Pour préparer une vidéo (compression, affiche) :

```bash
python3 outils/video.py ~/Downloads/presentation-bouchra.mov bouchra
python3 outils/video.py ~/Downloads/rushes.mov hero --boucle --debut 4 --duree 12
python3 outils/build.py
```

La boucle du héros ne se lance pas si le visiteur a réduit les animations ou active l’économie de données.

## Sources du contenu

- Catalogue B2B 2026 (PDF) : ancrage, manifeste, séjours, conditions, contact
- Affiche « L'Atlas, à la mesure d'une maison » : programmes détaillés et prix publics par personne

## À faire avant la mise en ligne

- **Photos.** Les images sont recadrées depuis le PDF et l'affiche : elles sont basse définition (de 190 à 1376 px de large) et générées par IA. Il faut de vraies photos de la maison, de l'équipe et des familles.
- **À vérifier avec le client :** la distance depuis Marrakech (« À 1 h », « à une heure de route » : retirée du site, absente des documents), les prix publics de l'affiche (sont-ils toujours valables ?), et ce qui est inclus ou non (transport, repas).
- **Version anglaise :** la clientèle internationale de Marrakech la cherchera. À prévoir.
- Mentions légales, une fois l'éditeur et l'hébergeur connus.
