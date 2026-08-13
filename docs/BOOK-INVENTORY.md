# Official & teacher books — inventory

PDFs live in the project root (gitignored). Run `npm run pdf:extract -- all` to refresh outlines.

| File | Identified as | Maps to subject | Usable? |
|------|---------------|-----------------|---------|
| `Officel Math book.pdf` | CNP Math 4ème SI | `mathematiques` | ✅ Full text extract |
| `physicsbook.pdf` | CNP Physique 4ème SI | `physique` | ✅ Full text extract |
| `chimie.pdf` | CNP Chimie 4ème SI | `chimie` | ✅ Full text extract — chemistry renderer |
| `programation.pdf` | CNP **Algorithmique et programmation** (Pascal + algo) | `informatique-algorithmique` | ✅ Pascal = **reference syntax only** |
| `Database.pdf` | Official BDD manual (~270 p.) | `informatique-bdd` | ⚠️ Scanned — manual structure now; OCR → admin review |
| `idk.pdf` | Teacher workbook — Mr Slim REGAIEG (STI/TIC web) | `informatique-web` (+ BDD TP → `informatique-bdd`) | ✅ HTML, CSS, JS, PHP |
| `french.pdf` | Français | `francais` | ✅ Reference metadata |
| `english.pdf` | English | `anglais` | ✅ Reference metadata |
| `arabe.pdf` | العربية | `arabe` | ✅ Reference metadata |
| `german.pdf` + `germanPart2.pdf` | Deutsch (2 volumes) | `allemand` | ✅ Reference metadata |

## Informatique tracks (5 subjects)

| Slug | Display name | Source |
|------|--------------|--------|
| `informatique-algorithmique` | Algorithmique & Théorie | `programation.pdf` (Pascal ref.) |
| `informatique-programmation` | Programmation | Python book pending (`programation-python.pdf`) |
| `informatique-web` | Web | `idk.pdf` |
| `informatique-bdd` | Bases de données | Manual map + `idk.pdf` TP; `Database.pdf` OCR later |
| `informatique-systemes` | Systèmes & Réseaux | Curriculum skeleton |

Legacy slugs `tic-theorie` and `tic-pratique` are **deactivated** after migration 18.

## Content locale policy

- **UI language** — user Settings (`interface_locale`), independent of course text.
- **Content locale per subject** — Math, Physics, Chemistry, Informatique → French; French → French; English → English; Arabic → Arabic; German → German.
- Do **not** translate all books into one common language.

## Notes

- **`programation.pdf`** is the official **Pascal** CNP book. Practical Python lives in **`informatique-programmation`** — add `programation-python.pdf` when available.
- **`Database.pdf`**: OCR text must carry `verification_state: ocr_unverified` until admin approval in **Content Review**. Never auto-publish OCR as trusted facts.
- **Chemistry** uses dedicated blocks (`chemical_equation`, `molar_calculation`, etc.) — not the generic STEM lesson renderer.

## Per-subject learning data

After migration `17_subject_scoped_user_data.sql`, mistakes, attempts, review items, and practice sessions store `subject_id` for filtering.

Import curriculum after setup: **Admin → Importer le curriculum BAC Master**.
