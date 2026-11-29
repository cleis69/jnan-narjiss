#!/usr/bin/env python3
"""Prépare une vidéo pour le site : MP4 léger + image d'affiche.

    python3 outils/video.py ~/Downloads/bouchra.mov bouchra
        → assets/video/bouchra.mp4 + assets/video/bouchra.jpg
          (vidéo de présentation : son conservé, lecture au clic)

    python3 outils/video.py ~/Downloads/rushes.mov hero --boucle --debut 4 --duree 12
        → assets/video/hero.mp4 + hero.jpg
          (boucle d'ambiance du héros : muette, 12 s à partir de 0:04)

Puis : python3 outils/build.py. Les blocs vidéo de l'accueil apparaissent
dès que le fichier existe (bouchra.mp4 → section « Rencontrez Bouchra »,
hero.mp4 → vidéo dans l'horizon du héros).

Nécessite ffmpeg (brew install ffmpeg).
"""
import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "video"


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
         "stream=width,height:format=duration", "-of", "json", str(path)],
        capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    st = d["streams"][0]
    return int(st["width"]), int(st["height"]), float(d["format"].get("duration", 0))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("source", help="fichier vidéo d'origine (.mov, .mp4…)")
    ap.add_argument("nom", help="nom de sortie, ex. bouchra ou hero")
    ap.add_argument("--boucle", action="store_true", help="boucle d'ambiance muette (héros)")
    ap.add_argument("--debut", type=float, default=0, help="début de l'extrait, en secondes")
    ap.add_argument("--duree", type=float, help="durée de l'extrait, en secondes (12 par défaut pour une boucle)")
    ap.add_argument("--max", type=int, default=1920, help="côté le plus long, en pixels (1920 par défaut)")
    ap.add_argument("--affiche", type=float, help="moment de l'image d'affiche, en secondes")
    a = ap.parse_args()

    if not shutil.which("ffmpeg"):
        sys.exit("ffmpeg est introuvable. Installez-le : brew install ffmpeg")
    src = Path(a.source).expanduser()
    if not src.is_file():
        sys.exit(f"Fichier introuvable : {src}")

    OUT.mkdir(parents=True, exist_ok=True)
    mp4, jpg = OUT / f"{a.nom}.mp4", OUT / f"{a.nom}.jpg"
    w, h, total = probe(src)
    duree = a.duree or (12 if a.boucle else None)

    # Côté le plus long ramené à --max px (1920 par défaut), dimensions paires, cadence d’origine.
    m = a.max
    scale = f"scale='if(gt(iw,ih),min({m},iw),-2)':'if(gt(iw,ih),-2,min({m},ih))'"
    cmd = ["ffmpeg", "-y", "-v", "error", "-stats"]
    if a.debut:
        cmd += ["-ss", str(a.debut)]
    cmd += ["-i", str(src)]
    if duree:
        cmd += ["-t", str(duree)]
    cmd += ["-vf", scale, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "slow",
            "-profile:v", "high", "-movflags", "+faststart"]
    if a.boucle:
        cmd += ["-crf", "27", "-an"]
    else:
        cmd += ["-crf", "24", "-c:a", "aac", "-b:a", "112k", "-ac", "2"]
    cmd.append(str(mp4))
    print("→ Encodage…")
    subprocess.run(cmd, check=True)

    # Affiche : une image prise une seconde après le début de l'extrait.
    t = a.affiche if a.affiche is not None else min(1.0, max(0.0, (duree or total) - 0.1))
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(t), "-i", str(mp4), "-frames:v", "1",
                    "-q:v", "3", str(jpg)], check=True)

    ow, oh, od = probe(mp4)
    mo = mp4.stat().st_size / 1e6
    print(f"✓ {mp4.relative_to(ROOT)}  {ow}×{oh}  {od:.1f} s  {mo:.1f} Mo")
    print(f"✓ {jpg.relative_to(ROOT)}  (affiche)")
    if mo > 40:
        print("⚠ Fichier lourd. Pour une boucle, raccourcissez avec --duree ; pour une présentation,"
              " GitHub refuse au-delà de 100 Mo.")
    print("Ensuite : python3 outils/build.py")


if __name__ == "__main__":
    main()
