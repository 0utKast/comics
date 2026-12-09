# 0utKast Comics — Free Bilingual Digital Graphic Novel Library (`ES` & `EN`)

**Live Web Portal:** [https://videotutoriales.com/comics/](https://videotutoriales.com/comics/)  
**Downloads (`PDF` & `CBZ`):** [GitHub Release `comics-v1.0.0`](https://github.com/0utKast/comics/releases/tag/comics-v1.0.0)

A standalone GitHub Pages portal showcasing all companion full-color Graphic Novels created by **0utKast**, featuring a responsive **3-mode online web reader** (Single Page, Dual Book Spread, Continuous Vertical Scroll), automatic **Spanish / English** language switching, reading progress persistence, and direct high-resolution **`PDF` & `CBZ`** downloads.

## Included Graphic Novels (`318` Full-Color Pages Total)
1. **Issue #04 — The Netrunner's Creed / El Credo de un Netrunner** (`45` pages EN & ES) — [Read ES](https://videotutoriales.com/comics/#read/netrunners-creed/es/1) · [Read EN](https://videotutoriales.com/comics/#read/netrunners-creed/en/1)
2. **Issue #03 — Project Icarus: The 2022 Ghost / Proyecto Ícaro: El Fantasma de 2022** (`38` pages EN & ES) — [Read ES](https://videotutoriales.com/comics/#read/project-icarus/es/1) · [Read EN](https://videotutoriales.com/comics/#read/project-icarus/en/1)
3. **Issue #02 — Crimson Veil / Velo Carmesí** (`38` pages EN & ES) — [Read ES](https://videotutoriales.com/comics/#read/crimson-veil/es/1) · [Read EN](https://videotutoriales.com/comics/#read/crimson-veil/en/1)
4. **Issue #01 — Dead Channel / Canal Muerto** (`38` pages EN & ES) — [Read ES](https://videotutoriales.com/comics/#read/dead-channel/es/1) · [Read EN](https://videotutoriales.com/comics/#read/dead-channel/en/1)

## Adding Future Comics
Add an entry to `COMICS_SPEC` in `scripts/build_comics_portal.py` and re-run it: the script converts new PNG pages to WebP, updates `data/catalog.json`, and keeps the portal static and fast for GitHub Pages.

## License & Fan Content Notice
Portal code and build scripts are licensed under **MIT License** (`LICENSE`). All Cyberpunk 2077 companion comics are free, non-commercial fan works created under CD Projekt RED's Fan Content Guidelines.
