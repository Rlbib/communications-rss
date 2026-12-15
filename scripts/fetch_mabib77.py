import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

FEEDS = [
    {"id": "901", "name": "Médiathèque Numérique", "icon": "🎬", "color": "#0284c7"},
    {"id": "948", "name": "Mangas.io", "icon": "🎌", "color": "#dc2626"},
    {"id": "66",  "name": "Livres numériques", "icon": "📖", "color": "#16a34a"},
    {"id": "912", "name": "Cafeyn", "icon": "📰", "color": "#ea580c"},
    {"id": "906", "name": "Mozaik", "icon": "🎓", "color": "#7c3aed"},
    {"id": "915", "name": "MusicMe", "icon": "🎵", "color": "#db2777"},
]

BASE_URL = (
    "https://www.lecture41.fr/recherche-simple"
    "?view=results&type_rech1=0&op1=-1&layout=perso&tri=-1&ordre=1"
    "&level=1&fct0=add_1_ressourcesnumeriques_{id}"
    "&tmpl=component&format=feed&task=rechsimple&type=rss"
)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Accept": "application/rss+xml, application/xml, text/xml, */*",
}


def parse_description(desc: str):
    author = ""
    year = ""
    if desc:
        m_auth = re.search(r"Auteur\s*:\s*([^<\n]+)", desc, re.IGNORECASE)
        if m_auth:
            author = m_auth.group(1).strip()
        m_year = re.search(r"Date d'[eé]dition\s*:\s*([^<\n]+)", desc, re.IGNORECASE)
        if m_year:
            year = m_year.group(1).strip()
    return author, year


def fetch_feed(feed_cfg: dict):
    url = BASE_URL.format(id=feed_cfg["id"])
    req = urllib.request.Request(url, headers=HEADERS)
    items = []
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            xml_bytes = resp.read()
        root = ET.fromstring(xml_bytes)
        for item in root.findall("./channel/item"):
            title = (item.findtext("title") or "Sans titre").strip()
            link = (item.findtext("link") or "").strip()
            desc = item.findtext("description") or ""
            author, year = parse_description(desc)
            enc = item.find("enclosure")
            image = enc.attrib.get("url", "").strip() if enc is not None else ""

            items.append({
                "title": title,
                "author": author,
                "year": year,
                "link": link,
                "image": image,
                "platformId": feed_cfg["id"],
                "platform": feed_cfg["name"],
                "icon": feed_cfg["icon"],
                "color": feed_cfg["color"],
            })
        print(f"[OK] {feed_cfg['name']} : {len(items)} notices")
    except Exception as e:
        print(f"[ERREUR] {feed_cfg['name']} ({url}) : {e}")
    return items


def main():
    all_items = []
    for f in FEEDS:
        all_items.extend(fetch_feed(f))

    if not all_items:
        raise SystemExit("Aucune notice récupérée (possible blocage réseau/Cloudflare). Fichier non écrasé.")

    output = {
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "total": len(all_items),
        "items": all_items,
    }

    out_path = Path("ma_bibli_77.json")
    out_path.write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Fichier {out_path} généré avec {len(all_items)} notices.")


if __name__ == "__main__":
    main()
