# Web pro aplikace Terezy Vitáskové

Společné stránky pro všechny aplikace: zásady ochrany soukromí a stránka
s kontaktem (Apple ji chce jako „Support URL“). Zveřejňuje se zdarma přes
GitHub Pages na **https://lamatlama.github.io/**.

| Adresa | Co tam je |
| --- | --- |
| `https://lamatlama.github.io/` | seznam aplikací |
| `https://lamatlama.github.io/<id>/` | stránka aplikace s kontaktem → **Support URL** |
| `https://lamatlama.github.io/<id>/privacy/` | zásady ochrany soukromí → **Privacy Policy URL** |

## Přidání nové aplikace

1. V `aplikace.mjs` zkopíruj blok aplikace (Terky Spider) a uprav hodnoty:
   `id` (bude v adrese, malá písmena a pomlčky), název, popis, co se ukládá
   v telefonu, oprávnění, sdílení, nákupy.
2. Spusť `node build.mjs` – vyrobí stránky.
3. Ulož a nahraj: `git add -A && git commit -m "Nová aplikace …" && git push`.
   Za minutu dvě je stránka venku.

Aplikaci odebereš smazáním jejího bloku v `aplikace.mjs` a její složky.

Společný text zásad (úvod, „data nesbíráme“, nákupy, děti, kontakt) je
v `build.mjs` v části `T` – změna se projeví u všech aplikací.

**Pozor:** text „nesbíráme žádné údaje“ se vypíše, jen když má aplikace
prázdné `collected`. Pokud by nějaká aplikace začala používat účty,
analytiku, reklamy nebo posílat data na server, je potřeba je do
`collected` vypsat – a změnit i odpovědi v App Store a Google Play.

## Zveřejnění (jen poprvé)

Na GitHubu: repozitář `lamatlama.github.io` → **Settings → Pages** →
Source: *Deploy from a branch*, Branch: `main`, složka `/ (root)` → Save.
