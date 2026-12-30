#!/usr/bin/env python3
"""Build static data/site-data.json for starpantry GitHub Pages."""
import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

DEMO_MAP = {
    "2026-12-28-sergizal-eclipse-toggle-ui": "demos/2026-12-28-sergizal-eclipse-toggle.html",
    "2026-12-28-sergizal-eclipse-moon-corona-texture": "demos/2026-12-28-sergizal-eclipse-toggle.html",
    "2026-12-30-whisper-ringed-eclipse-toggle-ui": "demos/2026-12-30-whisper-ringed-eclipse-toggle.html",
    "2026-12-30-whisper-glass-seascape-capsule-texture": "demos/2026-12-30-whisper-ringed-eclipse-toggle.html",
    "occluder-eclipse-toggle-ui": "demos/2026-12-30-whisper-ringed-eclipse-toggle.html",
    "pointer-proximity-attraction-ui": "demos/pattern-pointer-proximity-attraction.html",
    "spring-physics-micro-interactions-ui": "demos/pattern-spring-physics-micro-interactions.html",
    "scroll-driven-section-transform-ui": "demos/pattern-scroll-driven-section-transform.html",
    "handwritten-fragment-shader-texture": "demos/pattern-procedural-noise-texture.html",
    "2026-12-25-val-dorcia-theme-wave-sound-ui": "demos/2026-12-25-val-dorcia-theme-wave-sound-ui.html",
    "2026-12-24-impermanence-text-breakout-shatter-ui": "demos/2026-12-24-impermanence-text-breakout-shatter-ui.html",
    "2026-12-24-impermanence-scroll-letter-fall-ui": "demos/2026-12-24-impermanence-scroll-letter-fall-ui.html",
    "2026-12-20-oiloil-scroll-tilt-ui": "demos/2026-12-20-oiloil-scroll-tilt-ui.html",
    "2026-12-20-oiloil-notebook-texture": "demos/2026-12-20-oiloil-notebook-texture.html",
    "2026-12-17-attio-architecture-text-motion": "demos/2026-12-17-attio-architecture-text-motion.html",
    "2026-12-17-attio-architecture-resolution-grid": "demos/2026-12-17-attio-architecture-resolution-grid.html",
    "2026-12-10-fluid-fractal-ui": "demos/2026-12-10-fluid-fractal-ui.html",
    "2026-12-17-attio-architecture-hero-canvas": "demos/2026-12-17-attio-architecture-hero-canvas.html",
    "2026-12-17-attio-architecture-isometric-layers": "demos/2026-12-17-attio-architecture-isometric-layers.html",
    "2026-12-17-attio-architecture-outro-road": "demos/2026-12-17-attio-architecture-outro-road.html",
    "2026-12-17-attio-architecture-ring-diagrams": "demos/2026-12-17-attio-architecture-ring-diagrams.html",
    "2026-12-17-attio-architecture-ui": "demos/2026-12-17-attio-architecture-ui.html",
    "2026-12-18-tony-motion-tactile-skeuomorphic-ui": "demos/2026-12-18-tony-motion-tactile-skeuomorphic-ui.html",
    "2026-12-18-tony-motion-optical-lens-texture": "demos/2026-12-18-tony-motion-optical-lens-texture.html",
    "2026-12-20-oiloil-article-transition-ui": "demos/2026-12-20-oiloil-article-transition-ui.html",
    "2026-12-25-val-dorcia-intro-gather-ui": "demos/2026-12-25-val-dorcia-intro-gather-ui.html",
    "2026-12-25-val-dorcia-curved-step-cursor-ui": "demos/2026-12-25-val-dorcia-curved-step-cursor-ui.html",
    "2026-12-25-val-dorcia-field-notes-paint-texture": "demos/2026-12-25-val-dorcia-field-notes-paint-texture.html",
    "2026-12-24-impermanence-interactive-explainer-ui": "demos/2026-12-24-impermanence-interactive-explainer-ui.html",
    "2026-12-20-oiloil-hero-gaze-ui": "demos/2026-12-20-oiloil-hero-gaze-ui.html",
    "2026-12-18-tony-motion-pointer-physics-ui": "demos/2026-12-18-tony-motion-pointer-physics-ui.html",
    "2026-12-24-impermanence-shader-smoke-glow-texture": "demos/2026-12-24-impermanence-shader-smoke-glow-texture.html",
    "2026-12-18-tony-motion-3d-fields-texture": "demos/2026-12-18-tony-motion-3d-fields-texture.html",
    "2026-12-17-attio-architecture-texture": "demos/2026-12-17-attio-architecture-texture.html",
    "2026-12-17-attio-architecture-data-motion": "demos/2026-12-17-attio-architecture-data-motion.html",
    "2026-12-10-fluid-fractal-texture": "demos/2026-12-10-fluid-fractal-texture.html",
}


def hex_to_family(hex_str: str) -> str:
    h = hex_str.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return "中性灰"
    try:
        r, g, b = int(h[0:2], 16) / 255.0, int(h[2:4], 16) / 255.0, int(h[4:6], 16) / 255.0
    except ValueError:
        return "中性灰"
    mx, mn = max(r, g, b), min(r, g, b)
    l = (mx + mn) / 2.0
    d = mx - mn
    s = 0.0 if d == 0 else d / (1 - abs(2 * l - 1))
    if l < 0.2:
        return "深黑"
    if l > 0.84 and s < 0.22:
        return "淺白"
    if s < 0.14:
        return "中性灰"
    if d == 0:
        hue = 0.0
    elif mx == r:
        hue = ((g - b) / d) % 6 * 60
    elif mx == g:
        hue = ((b - r) / d + 2) * 60
    else:
        hue = ((r - g) / d + 4) * 60
    if hue < 22 or hue >= 340:
        return "紅橘"
    if hue < 55:
        return "暖黃棕"
    if hue < 165:
        return "綠青"
    if hue < 255:
        return "藍"
    return "紫粉"


def strip_md_inline(text: str) -> str:
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return re.sub(r"\s+", " ", text).strip()


def classify_section(title: str) -> str:
    t = title.strip()
    if "通用版" in t:
        return "universal"
    if "技術棧" in t or "單頁" in t:
        return "tech"
    if "可直接用" in t:
        return "usable"
    if "拆解" in t:
        return "breakdown"
    if "適合用在哪" in t:
        return "usecase"
    if "來源" in t or "模式卡" in t:
        return "meta"
    if "相關詞" in t:
        return "terms"
    return "other"


def parse_markdown(md_text: str):
    lines = md_text.splitlines()
    title = ""
    date = ""
    source_line = ""
    sections = []
    cur_title = None
    cur_lines = []

    for line in lines:
        if not title and line.startswith("# "):
            title = line[2:].strip()
            continue
        if cur_title is None:
            m_date = re.match(r"^-\s*\*\*收藏日期\*\*[：:]\s*(.+)$", line.strip())
            if m_date:
                date = m_date.group(1).strip()
            m_src = re.match(r"^-\s*\*\*來源網址\*\*[：:]\s*(.+)$", line.strip())
            if m_src:
                source_line = m_src.group(1).strip()
        if line.startswith("## "):
            if cur_title is not None:
                sections.append({
                    "title": cur_title,
                    "key": classify_section(cur_title),
                    "markdown": "\n".join(cur_lines).strip(),
                })
            cur_title = line[3:].strip()
            cur_lines = []
        elif cur_title is not None:
            cur_lines.append(line)

    if cur_title is not None:
        sections.append({
            "title": cur_title,
            "key": classify_section(cur_title),
            "markdown": "\n".join(cur_lines).strip(),
        })

    # Extract concise summary
    summary = ""
    for pref in ("breakdown", "universal"):
        sec = next((s for s in sections if s["key"] == pref), None)
        if sec:
            for raw_l in sec["markdown"].splitlines():
                l = raw_l.strip()
                if not l or l.startswith("#") or l.startswith("```") or l.startswith("|") or l.startswith("標註："):
                    continue
                if l.startswith("- "):
                    l = l[2:].strip()
                cleaned = strip_md_inline(l)
                if len(cleaned) >= 18:
                    summary = cleaned[:130] + ("…" if len(cleaned) > 130 else "")
                    break
        if summary:
            break

    return {
        "title": title,
        "date": date,
        "sourceLine": source_line,
        "summary": summary,
        "sections": sections,
    }


def main():
    index_data = json.loads((ROOT / "index.json").read_text(encoding="utf-8"))
    glossary_data = json.loads((ROOT / "glossary.json").read_text(encoding="utf-8"))

    raw_cards = index_data.get("cards", [])
    raw_terms = glossary_data.get("terms", [])

    term_cards_map = {t["id"]: list(t.get("cards", [])) for t in raw_terms}
    entries = []

    for item in raw_cards:
        cid = item["id"]
        kind = item.get("kind", "card")
        folder = "patterns" if kind == "pattern" else "cards"
        md_rel = f"{folder}/{cid}.md"
        md_path = ROOT / md_rel
        md_text = md_path.read_text(encoding="utf-8") if md_path.exists() else ""
        parsed = parse_markdown(md_text)

        demo_url = DEMO_MAP.get(cid)
        if not demo_url and (ROOT / "demos" / f"{cid}.html").exists():
            demo_url = f"demos/{cid}.html"

        colors = item.get("main_colors", [])
        families = []
        for c in colors:
            fam = hex_to_family(c)
            if fam not in families:
                families.append(fam)

        for tid in item.get("terms", []):
            if tid in term_cards_map and cid not in term_cards_map[tid]:
                term_cards_map[tid].append(cid)

        entries.append({
            "id": cid,
            "kind": kind,
            "category": item.get("category", ""),
            "title": parsed["title"] or cid,
            "summary": parsed["summary"],
            "date": parsed["date"] or (cid[:10] if re.match(r"^\d{4}-\d{2}-\d{2}", cid) else ""),
            "tags": item.get("tags", []),
            "main_colors": colors,
            "color_families": families,
            "thumb": item.get("thumb", ""),
            "source": item.get("source", "") or parsed["sourceLine"],
            "pattern": item.get("pattern"),
            "sources": item.get("sources", []),
            "terms": item.get("terms", []),
            "mdPath": md_rel,
            "demoUrl": demo_url,
            "sections": parsed["sections"],
        })

    # Sort: patterns first, then cards newest first
    entries.sort(key=lambda e: (0 if e["kind"] == "pattern" else 1, "" if e["kind"] == "pattern" else e["date"]), reverse=False)
    patterns = [e for e in entries if e["kind"] == "pattern"]
    cards = sorted([e for e in entries if e["kind"] != "pattern"], key=lambda e: (e["date"], e["id"]), reverse=True)
    ordered_entries = patterns + cards

    terms_out = []
    for t in raw_terms:
        tid = t["id"]
        terms_out.append({
            "id": tid,
            "zh": t.get("zh", ""),
            "en": t.get("en", ""),
            "aliases": t.get("aliases", []),
            "layer": t.get("layer", "tech"),
            "plain": t.get("plain", ""),
            "looks_like": t.get("looks_like", ""),
            "cards": term_cards_map.get(tid, []),
            "related": t.get("related", []),
            "usage": t.get("usage", {}),
            "status": t.get("status", ""),
            "added": t.get("added", ""),
        })

    out_dir = ROOT / "data"
    out_dir.mkdir(exist_ok=True)
    site_data = {
        "meta": {
            "totalEntries": len(ordered_entries),
            "patternCount": len(patterns),
            "cardCount": len(cards),
            "termCount": len(terms_out),
            "demoCount": sum(1 for e in ordered_entries if e["demoUrl"]),
        },
        "entries": ordered_entries,
        "terms": terms_out,
    }
    out_path = out_dir / "site-data.json"
    out_path.write_text(json.dumps(site_data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("Built", out_path, site_data["meta"])


if __name__ == "__main__":
    main()
