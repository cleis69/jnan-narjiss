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

## Modifier le site

Les pages se modifient dans `src/` : en-tête, pied de page et `<head>` sont communs, dans `outils/partials/`.

```bash
python3 outils/build.py
```

Ne modifiez pas les `.html` de la racine : ils sont régénérés à chaque build.
Le build écrit aussi `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll` et, avec un vrai domaine, `CNAME`. L'adresse publique se règle dans `SITE_URL`, en haut de `outils/build.py`.

## Mise en ligne

Première publication : `COMMENCER-ICI.md`. Mises à jour et domaine : `PUBLIER.md`.

## Sources du contenu

- Catalogue B2B 2026 (PDF) : ancrage, manifeste, séjours, conditions, contact
- Affiche « L'Atlas, à la mesure d'une maison » : programmes détaillés et prix publics par personne

## À faire avant la mise en ligne

- **Photos.** Les images sont recadrées depuis le PDF et l'affiche : elles sont basse définition (de 190 à 1376 px de large) et générées par IA. Il faut de vraies photos de la maison, de l'équipe et des familles.
- **À vérifier avec le client :** « À 1 h de Marrakech » (héros), les prix publics de l'affiche (sont-ils toujours valables ?), et ce qui est inclus ou non (transport, repas).
- Mentions légales, une fois l'éditeur et l'hébergeur connus.
