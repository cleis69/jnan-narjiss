# Commencer ici

Mettre le site Jnan Narjiss en ligne avec **GitHub Desktop**.
**Environ 10 minutes.** Pas de ligne de commande, pas de token.

Le dossier est déjà un dépôt Git prêt à publier, sur la branche `main`.

---

# Étape 1 — Vérifier le site (1 min)

Double-clique sur `index.html`. Tu dois voir :

- un fond vert jade, le titre « L'Atlas, à la mesure d'une maison. » et la vallée de l'Ourika
- un fil jaune qui se dessine quand tu fais défiler la page
- la carte du séjour signature, qui trace l'itinéraire jour après jour
- des prix qui changent quand tu cliques **2 / 4 / 6 voyageurs**

> En double-clic, quelques navigateurs bloquent certains effets. Pour voir le site exactement
> comme en ligne : `python3 -m http.server` dans le dossier, puis `http://localhost:8000`.

---

# Étape 2 — Ajouter le dossier dans GitHub Desktop (2 min)

1. Ouvre **GitHub Desktop**
2. Menu **File** → **Add Local Repository…** *(ou `Cmd + O`)*
3. **Choose…** → sélectionne le dossier **`jnan-narjiss`** → **Open**
4. Clique **Add Repository**

Dans l'onglet *History*, tu dois voir le premier commit : `Site Jnan Narjiss`.

> **« This directory does not appear to be a Git repository »** :
> tu as choisi le mauvais dossier. Ce doit être `jnan-narjiss` lui-même,
> celui qui contient `index.html`.

---

# Étape 3 — Publier sur GitHub (2 min)

1. En haut, bouton **Publish repository**
2. Remplis :

| Champ | Valeur |
|---|---|
| **Name** | `jnan-narjiss` *(exactement ce nom)* |
| **Description** | *(laisse vide)* |
| **Keep this code private** | 🔴 **DÉCOCHE CETTE CASE** |

> ⚠️ **Le nom doit être `jnan-narjiss`.** L'adresse du site, le sitemap et la page 404
> sont réglés sur `cleis69.github.io/jnan-narjiss/`. Avec un autre nom, change
> `SITE_URL` en haut de `outils/build.py`, relance le build, puis fais commit + push.

> ⚠️ **La case « Keep this code private » doit être décochée.**
> L'hébergement gratuit de GitHub Pages ne fonctionne que sur un dépôt public.

3. Clique **Publish repository**

---

# Étape 4 — Mettre le site en ligne (2 min)

1. Dans GitHub Desktop : **Repository** → **View on GitHub** *(ou `Cmd + Maj + G`)*
2. Onglet **Settings** → menu de gauche **Pages**
3. Sous *Build and deployment* :
   - **Source** : `Deploy from a branch`
   - **Branch** : `main` · dossier `/ (root)`
   - **Save**
4. **Attends 2 minutes**, rafraîchis la page

Ton adresse s'affiche en haut :

```
https://cleis69.github.io/jnan-narjiss/
```

**Vérifie en ligne :** ouvre une page qui n'existe pas, par exemple
`https://cleis69.github.io/jnan-narjiss/test`. Tu dois voir « Ce sentier ne mène nulle part. »,
avec la mise en forme du site.

---

# Publier une modification, plus tard

1. Modifie la page dans `src/`, puis lance le build (voir `PUBLIER.md`)
2. GitHub Desktop, onglet **Changes** : écris un résumé en trois mots
3. **Commit to main**, puis **Push origin**

Le site en ligne se met à jour tout seul en une minute.

---

# Si ça coince

| Situation | Solution |
|---|---|
| GitHub Desktop ne voit pas le dépôt | Mauvais dossier : choisis `jnan-narjiss` lui-même. |
| Pas de bouton **Publish repository** | Déjà publié : utilise **Push origin**. |
| **Push origin** grisé | Rien à envoyer, ou fais d'abord un commit. |
| Erreur 404 juste après l'activation | Attends 2 minutes de plus. Vérifie que `index.html` est à la racine du dépôt sur github.com. |
| Pas de bouton Pages ou site invisible | Le dépôt est privé : **Settings** → tout en bas → **Change visibility** → Public. |
| Page 404 sans mise en forme | Le dépôt ne s'appelle pas `jnan-narjiss` : voir l'étape 3. |

---

# Avant d'envoyer le lien au client

Les photos sont **des recadrages du catalogue PDF et de l'affiche** : basse définition et générées par IA.
Dis-le clairement au client :

> « Les images donnent le ton et la mise en page. Elles seront remplacées par
> de vraies photos de la maison et des familles : c'est ce dont j'ai besoin de votre côté. »

Fais-lui aussi valider ces points (détails dans `SITE.md`) :
- la distance depuis Marrakech (retirée du site en attendant)
- les prix publics de l'affiche
- ce qui est inclus ou non (transport, repas)
