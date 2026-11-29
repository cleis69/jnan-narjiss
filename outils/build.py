#!/usr/bin/env python3
"""Assemble les pages : src/*.html + partials -> racine du site.

Chaque page de src/ commence par un bloc de métadonnées :
    <!--
    title: ...
    desc: ...
    page: sejours
    -->
puis le contenu de <main>. Lancer : python3 outils/build.py

Le build écrit aussi sitemap.xml, robots.txt, .nojekyll et, si l'adresse
n'est pas en github.io, le fichier CNAME attendu par GitHub Pages.
"""
import json
import re
import shutil
import subprocess
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

# ── Adresse publique du site ─────────────────────────────────────────────
# GitHub Pages : https://<compte>.github.io/<dépôt>/
# Le jour d'un vrai domaine, remplacez par exemple par "https://jnannarjiss.ma/"
# puis relancez le build.
SITE_URL = "https://cleis69.github.io/jnan-narjiss/"

ROOT = Path(__file__).resolve().parent.parent
PARTS = Path(__file__).resolve().parent / "partials"
SRC = ROOT / "src"

ICONS = {
    "wa": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.3-.3-.3-.5-.4z"/></svg>',
    "arrow": '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    "play": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.4-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/></svg>',
    "sound": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="w1" d="M15.5 9.2a4 4 0 0 1 0 5.6"/><path class="w2" d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8"/><path class="x" d="m16 9.5 5 5m0-5-5 5"/></svg>',
    "mail": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
}

def icons(s):
    return re.sub(r"\{\{icon:(\w+)\}\}", lambda m: ICONS[m.group(1)], s)


# ── Vidéos ───────────────────────────────────────────────────────────────
# <!--if:assets/video/x.mp4--> … <!--else--> … <!--endif-->
# garde le premier bloc si le fichier existe, sinon le bloc « else » (facultatif).
def conditions(s):
    def pick(m):
        oui, _, non = m.group(2).partition("<!--else-->")
        return oui if (ROOT / m.group(1)).is_file() else non
    return re.sub(r"<!--if:([^>]+?)-->(.*?)<!--endif-->", pick, s, flags=re.S)


def dimensions(path):
    """Largeur et hauteur d'une vidéo (ffprobe), ou 16:9 par défaut."""
    if shutil.which("ffprobe"):
        try:
            out = subprocess.run(
                ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                 "stream=width,height", "-of", "json", str(path)],
                capture_output=True, text=True, check=True).stdout
            st = json.loads(out)["streams"][0]
            return int(st["width"]), int(st["height"])
        except Exception:
            pass
    return 1920, 1080


# {{player:assets/video/x.mp4|Libellé accessible|Texte du bouton (facultatif)}}
# → lecteur avec affiche (même nom en .jpg) et bouton de lecture.
def players(s):
    def make(m):
        src, label = m.group(1), m.group(2)
        visible = m.group(3) or label
        w, h = dimensions(ROOT / src)
        poster = re.sub(r"\.\w+$", ".jpg", src)
        orient = "portrait" if h > w else "paysage"
        return (
            f'<figure class="player player--{orient}" style="--ar:{w}/{h}">'
            f'<video preload="none" playsinline width="{w}" height="{h}" poster="{poster}">'
            f'<source src="{src}" type="video/mp4"></video>'
            f'<button class="player__play" type="button" aria-label="{label}">{ICONS["play"]}<span>{visible}</span></button>'
            f"</figure>"
        )
    return re.sub(r"\{\{player:([^|}]+)\|([^|}]+)(?:\|([^}]+))?\}\}", make, s)

# ── Langues ──────────────────────────────────────────────────────────────
# Le français est à la racine (src/), l'anglais dans en/ (src/en/).
# Chaque page porte une clé « page: » commune aux deux langues : elle sert au
# menu, au sélecteur FR / EN et aux balises hreflang.
LANGS = {
    "fr": {"src": SRC, "out": ROOT, "prefix": "", "suffix": "", "locale": "fr_FR",
           "files": {"index": "index.html", "sejours": "sejours.html", "maison": "maison.html",
                     "agences": "agences.html", "contact": "contact.html"}},
    "en": {"src": SRC / "en", "out": ROOT / "en", "prefix": "en/", "suffix": ".en", "locale": "en_GB",
           "files": {"index": "index.html", "sejours": "stays.html", "maison": "the-house.html",
                     "agences": "agencies.html", "contact": "contact.html"}},
}


def page_url(site, lang, key):
    f = LANGS[lang]["files"][key]
    return site + LANGS[lang]["prefix"] + ("" if f == "index.html" else f)


def build():
    site = SITE_URL.rstrip("/") + "/"
    u = urlparse(site)
    pages = []
    for lang, L in LANGS.items():
        if not L["src"].is_dir():
            continue
        L["out"].mkdir(exist_ok=True)
        head = (PARTS / "head.html").read_text()
        header = (PARTS / f"header{L['suffix']}.html").read_text()
        footer = (PARTS / f"footer{L['suffix']}.html").read_text()
        other = "en" if lang == "fr" else "fr"
        for src in sorted(L["src"].glob("*.html")):
            raw = src.read_text()
            m = re.match(r"\s*<!--(.*?)-->\s*", raw, re.S)
            meta = dict(re.findall(r"^\s*(\w+):\s*(.+?)\s*$", m.group(1), re.M))
            body = players(conditions(raw[m.end():]))
            page = meta.get("page", "")
            h = re.sub(r"\{\{cur:(\w+)\}\}", lambda x: ' aria-current="page"' if x.group(1) == page else "", header)
            is404 = src.name == "404.html"
            url = site + L["prefix"] + ("" if src.name == "index.html" else src.name)
            # Lien vers la même page dans l'autre langue (sélecteur + hreflang)
            alt = ""
            twin = None
            if page in L["files"] and page in LANGS[other]["files"] and (LANGS[other]["src"] / LANGS[other]["files"][page]).is_file():
                twin = page_url(site, other, page)
                rel = ("en/" if lang == "fr" else "../") + LANGS[other]["files"][page]
                h = h.replace("{{switch}}", rel.replace("/index.html", "/").replace("../index.html", "../"))
                alt = (f'<link rel="alternate" hreflang="{lang}" href="{url}">\n'
                       f'<link rel="alternate" hreflang="{other}" href="{twin}">\n'
                       f'<link rel="alternate" hreflang="x-default" href="{page_url(site, "fr", page)}">\n')
            h = h.replace("{{switch}}", "en/" if lang == "fr" else "../")
            # La 404 est servie à n'importe quelle adresse : <base> y rétablit les chemins.
            base = f'<base href="{u.path}">\n<meta name="robots" content="noindex">\n' if is404 else ""
            hd = (head.replace("{{title}}", meta["title"]).replace("{{desc}}", meta["desc"])
                      .replace("{{url}}", url).replace("{{site}}", site).replace("{{base}}", base)
                      .replace("{{locale}}", L["locale"]).replace("{{alternates}}", alt))
            if not is404:
                pages.append(url)
            out = (
                f'<!doctype html>\n<html lang="{lang}">\n<head>\n' + hd + "</head>\n"
                + "<body" + (f' class="{meta["body"]}"' if meta.get("body") else "")
                + (f' data-bar="{meta["bar"]}"' if meta.get("bar") else "") + ">\n"
                + h + '<main id="main">\n' + body.strip() + "\n</main>\n" + footer + "</body>\n</html>\n"
            )
            out = icons(out)
            if lang != "fr":
                # pages dans en/ : les fichiers communs sont un niveau au-dessus
                out = re.sub(r'(\b(?:src|href|poster))="assets/', r'\1="../assets/', out)
            (L["out"] / src.name).write_text(out)
            print("✓", L["prefix"] + src.name)

    today = date.today().isoformat()
    urls = "".join(f"  <url><loc>{x}</loc><lastmod>{today}</lastmod></url>\n" for x in pages)
    (ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "</urlset>\n")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {site}sitemap.xml\n")
    (ROOT / ".nojekyll").write_text("")
    cname = ROOT / "CNAME"
    if u.hostname.endswith("github.io"):
        cname.unlink(missing_ok=True)
    else:
        cname.write_text(u.hostname + "\n")
        print("✓ CNAME", u.hostname)
    print("✓ sitemap.xml, robots.txt —", site)

if __name__ == "__main__":
    build()
