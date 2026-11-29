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
Le sélecteur **2 / 4 / 6 voyageurs** (6 par défaut) met à jour les prix et pré-remplit le message WhatsApp, et le choix est mémorisé d'une page à l'autre.
Sur mobile, une **barre de réservation** reste en bas de l'écran. Sur la page Séjours, elle affiche le séjour en cours de lecture et son prix.

## Direction visuelle : « Un même fil »

| | |
|---|---|
| Couleurs | jade `#173f37` (la vallée), neige `#eef0ea` (fond), narcisse `#f2b71f` (accent, le « narjiss » du nom), ardoise `#141c1a` (texte) |
| Polices | Gambetta (titres, avec sa vraie italique) et Switzer (texte, étiquettes, prix), chargées depuis Fontshare, gratuites pour un usage commercial |
| En-tête | transparent sur le héros, devient une capsule flottante au défilement. Bouton « Réserver » toujours visible sur ordinateur |
| Héros | la phrase de Bouchra en titre (« Un Maroc qu’on ne visite pas, mais que l’on vit. ») et sa vidéo de présentation au format vertical d’origine : muette en boucle, bouton « Écouter » pour la relancer avec le son |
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

## Deux langues

| | Français | English |
|---|---|---|
| Sources | `src/*.html` | `src/en/*.html` |
| En-tête / pied | `outils/partials/header.html`, `footer.html` | `header.en.html`, `footer.en.html` |
| Pages publiées | racine : `sejours.html`, `maison.html`, `agences.html`… | `en/` : `stays.html`, `the-house.html`, `agencies.html`… |
| Vidéo du héros | présentation de Bouchra en français | sa présentation en anglais |
| Prix | 1 590 DH | 1,590 MAD |

- Un bouton **EN / FR** dans l’en-tête mène à la même page dans l’autre langue. Les balises `hreflang` indiquent les deux versions à Google.
- Le JavaScript lit la langue de la page (`<html lang>`) : prix, messages WhatsApp, barre mobile et formulaire sont traduits (dictionnaire en haut de `assets/js/site.js`).
- Les noms des séjours (Vivre Ourika, Deux Vallées, Vivre l’Atlas autrement) restent en français dans les deux langues : ce sont des noms propres.
- Les reels « Les cascades », « L’arbouse » et « Le partage » sont en français : la version anglaise l’indique.
- **Une modification de texte se fait dans les deux langues** : `src/` et `src/en/`. Le générateur fait le reste (`python3 outils/build.py`).

## Mise en ligne

Première publication : `COMMENCER-ICI.md`. Mises à jour et domaine : `PUBLIER.md`.

## Vidéos

Source : `ultravision-videos/jnan-narjiss-reels/renders/`, **versions sans musique**. Les versions `-musique` utilisent un remix sans licence, réservé à la présentation au client : à ne pas mettre sur le site.
Toutes en 720 × 1280, avec leur affiche `.jpg` du même nom.

| Fichier | Reel | Où |
|---|---|---|
| `presentation-bouchra.mp4` (26 s, 7,3 Mo) | 1 · Le vrai Maroc | héros de l’accueil, muet en boucle, bouton « Écouter » |
| `reel-les-cascades.mp4` (21 s, 9,4 Mo) | 3 · Les cascades | accueil, section « La vallée, racontée par Bouchra » |
| `reel-l-arbouse.mp4` (17 s, 6,6 Mo) | 4 · L’arbouse | accueil, même section |
| `reel-english.mp4` (25 s, 5,8 Mo) | 5 · English | accueil, même section, et page Agences |
| `reel-le-partage.mp4` (22 s, 5,5 Mo) | 2 · Le partage | La maison |

Les reels ne se chargent qu’au clic, avec le son. Lancer une vidéo met les autres en pause.

La vidéo démarre muette (les sous-titres sont incrustés), se met en pause hors de l’écran, et ne se lance pas si le visiteur a réduit les animations ou active l’économie de données. L’affiche s’affiche à sa place.

Pour préparer une autre vidéo (compression, affiche) :

```bash
python3 outils/video.py ~/chemin/video.mp4 nom --max 1280 --affiche 5.6
```

Le générateur sait aussi afficher un bloc seulement si un fichier existe (`<!--if:assets/video/x.mp4--> … <!--else--> … <!--endif-->`) et poser un lecteur (`{{player:assets/video/x.mp4|Libellé du bouton}}`).

**Avant la mise en ligne publique** (voir `GUIDE.md` des reels) : accord des personnes reconnaissables dans la vidéo, notamment le grillardin et le serveur.

## Images

Toutes en WebP dans `assets/img/`, de 60 à 290 Ko.

| Origine | Fichiers |
|---|---|
| **Générées par IA** (vallée de l’Ourika, illustrations) | `ourika-panorama`, `the-vallee`, `imlil-randonnee`, `aghbalo-village`, `asni-terrasses`, `setti-fatma`, `terrasse-the`, `salon-maison`, `vtt-ourika-ia`, `bahia` |
| **Photos de la maison** (fournies le 29/11) | `maison-vue-terrasse` (fond du héros, bandeau La maison, aperçu des partages), `maison-salon-marocain`, `maison-salon-cheminee`, `maison-chambre-balcon`, `maison-chambre-double`, `maison-chambre-deux-lits` |
| **Photos** (carte mémoire, `DCIM/100MSDCF`, tournage à Setti Fatma, DSC04415 → 04448) | `photo-oued-setti-fatma` (4415), `photo-tajine` (4446), `photo-tajine-detail` (4448, en réserve), `photo-lecture-oued` (4440), `photo-coussins` (4436), `photo-coussins-tapis` (4432), `photo-passerelle` (4426), `photo-terrasses-oued` (4431) |
| **Vraies images** (extraites des rushes 4K des reels) | `bouchra-terrasse`, `la-tablee`, `oued-coussins`, `oued-cafes`, `montagne-soir`, `passerelle` |

Écartées volontairement : les photos où l’enseigne ou le menu du café apparaissent (le guide des reels demande de ne pas le citer) et celles où des personnes sont reconnaissables.
Les bandeaux photo des pages intérieures portent la mention « Image d’illustration ». À remplacer par de vraies photos de la maison dès qu’il y en a.

## Sources du contenu

- Catalogue B2B 2026 (PDF) : ancrage, manifeste, séjours, conditions, contact
- Affiche « L'Atlas, à la mesure d'une maison » : programmes détaillés et prix publics par personne

## À faire avant la mise en ligne

- **Photos.** Les images sont recadrées depuis le PDF et l'affiche : elles sont basse définition (de 190 à 1376 px de large) et générées par IA. Il faut de vraies photos de la maison, de l'équipe et des familles.
- **À vérifier avec le client :** la distance depuis Marrakech (« À 1 h », « à une heure de route » : retirée du site, absente des documents), les prix publics de l'affiche (sont-ils toujours valables ?), et ce qui est inclus ou non (transport, repas).
- **Version anglaise :** la clientèle internationale de Marrakech la cherchera. À prévoir.
- Mentions légales, une fois l'éditeur et l'hébergeur connus.
