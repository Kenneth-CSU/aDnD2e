# aDnD2e
adnd 2nd edition CS

## Quick Start (File-First)

1. Open `index.html` directly in your browser (`file://` mode works).
2. Optional HTTP mode: run `./setup.sh --serve` (macOS/Linux) or `setup.bat --serve` (Windows) and then open `http://localhost:8080/index.html`.
3. Use HTTP mode only when needed (for example, service worker/PWA validation).

## Item Metadata Expansion

The project now includes expanded gameplay metadata for equipment in:

- `data/items.json`
- `data/weapons.json`
- `data/armour.json`
- `data/itemClassifications.json`

Added metadata includes:

- category and subcategory fields
- damage type tagging
- role tagging
- modifier mechanics metadata (type, target, role)

## New CRUD Page

Use `itemMechanics.html` for bulk metadata editing without changing the existing base item/weapon/armour CRUD pages.

It loads and saves via browser localStorage keys:

- `itemsDB`
- `weaponsDB`
- `armourDB`
- `itemClassificationsDB`

## Local-First Runtime (Option A)

This repository now includes local-first runtime hardening:

- `data/*.js` companion files that expose embedded default datasets on `window.*`
- shared navigation renderer (`scripts/nav.js`) used by all pages
- shared CSS (`styles/shared.css`) with mobile/touch-target improvements
- `scripts/local-default-data.js` + `scripts/file-fetch-shim.js` for `file://` fallback data loading
- campaign character export/import backup controls
- character schema versioning + migration (`schemaVersion`)
- PWA scaffold (`manifest.json`, `sw.js`) with service worker registration on `index.html`

## Books Corpus Trace

`data/bookCorpusTrace.json` stores item/weapon/armour name hit counts and sample snippets from the books corpus (`books/FullTextSearch.txt`).

## Enrichment Script

Run the enrichment script to regenerate metadata and corpus traces:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
./scripts/enrich-item-metadata.ps1
```
