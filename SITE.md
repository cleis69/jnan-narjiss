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

## Mise en ligne

Première publication : `COMMENCER-ICI.md`. Mises à jour et domaine : `PUBLIER.md`.

## Vidéos

| Fichier | Source | Où |
|---|---|---|
| `assets/video/presentation-bouchra.mp4` (720 × 1280, 26 s, 7,3 Mo, montage du 29/11 à 16 h 39) + `.jpg` (affiche) | reel 1 « Le vrai Maroc », `ultravision-videos/jnan-narjiss-reels/renders/` | héros de l’accueil |

Après un nouveau montage : relancer `outils/video.py` (même nom), puis augmenter le `?v=` du lien dans `src/index.html` et dans `main.css` pour que les navigateurs ne gardent pas l’ancienne version.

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
| **Vraies images** (extraites des rushes 4K des reels) | `bouchra-terrasse`, `la-tablee`, `oued-coussins`, `oued-cafes`, `montagne-soir`, `passerelle` |

Les bandeaux photo des pages intérieures portent la mention « Image d’illustration ». À remplacer par de vraies photos de la maison dès qu’il y en a.

## Sources du contenu

- Catalogue B2B 2026 (PDF) : ancrage, manifeste, séjours, conditions, contact
- Affiche « L'Atlas, à la mesure d'une maison » : programmes détaillés et prix publics par personne

## À faire avant la mise en ligne

- **Photos.** Les images sont recadrées depuis le PDF et l'affiche : elles sont basse définition (de 190 à 1376 px de large) et générées par IA. Il faut de vraies photos de la maison, de l'équipe et des familles.
- **À vérifier avec le client :** la distance depuis Marrakech (« À 1 h », « à une heure de route » : retirée du site, absente des documents), les prix publics de l'affiche (sont-ils toujours valables ?), et ce qui est inclus ou non (transport, repas).
- **Version anglaise :** la clientèle internationale de Marrakech la cherchera. À prévoir.
- Mentions légales, une fois l'éditeur et l'hébergeur connus.
