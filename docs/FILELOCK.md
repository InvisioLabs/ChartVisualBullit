# Cursor SOFT Lock — .cursorrules v2 (herindeling)

**Doel**: Agent in Cursor laten *stoppen* bij bevroren paden met `.cursorrules`. Geen nieuwe dependencies. Combineer dit met harde checks (pre‑commit/CI) buiten Cursor.

---

## 1) Overzicht
- Soft lock in Cursor = gedragsregel, niet technisch afdwingen.
- Harde lock = pre‑commit hook + CI validator + (optioneel) OS read‑only.
- `.cursorrules` stuurt het model, locks blokkeren commits.

---

## 2) Terminologie
- **Frozen pad**: bestand of glob dat niet gewijzigd mag worden.
- **Scope**: expliciete bestandslijst die in de huidige fase wél aangepast mag worden.
- **Gate**: einde van een fase; nieuwe frozen set wordt vastgelegd.

---

## 3) Quickstart (checklist)
- [ ] Maak `.cursorrules` in de repo‑root.
- [ ] Vul de basistemplate (zie §4) met je huidige frozen paden.
- [ ] Start elke taak met de *Prefix‑prompt* (zie §6).
- [ ] Test: vraag Cursor een frozen bestand te wijzigen → verwacht “LOCK VIOLATION”.
- [ ] Na elke gate: update `.cursorrules` en commit mee met de lock‑artefacten.

---

## 4) `.cursorrules` — basistemplate
Sla op als `/.cursorrules` (UTF‑8).

```text
# Cursor Rules — SOFT LOCK
# Do NOT edit or propose diffs for the frozen paths below.

POLICY: FROZEN PATHS (READ‑ONLY)
Do NOT edit, refactor, move, rename, or propose diffs for these globs:
- LOCKS/*.lock.json
- pbiviz.json
- capabilities.json
- src/locales/*.json
# Voeg hier per fase extra paden toe (uit LOCKS/Fx.include.txt):
# - src/components/Landing.tsx
# - src/styles/base.css

ON VIOLATION
If any proposed change touches a frozen path, STOP and output exactly:
LOCK VIOLATION: <path>

ALLOWED
- You may read frozen files for context.
- Only propose diffs for non‑frozen files.

FORMAT
- Output unified diffs for non‑frozen files only.
```

Tips: gebruik forward slashes in paden en maak globs zo specifiek mogelijk.

---

## 5) Per fase workflow
**Start**
1. Nieuwe branch: `phase/Fx-onderwerp`.
2. Open het buildplan en verzamel de *scope‑bestanden* voor deze fase.
3. Werk `.cursorrules` bij met alle bestaande frozen paden; laat scope‑bestanden ongemoeid (die zijn bewerkbaar).

**Uitvoeren in Cursor**
4. Start één taak met de Prefix‑prompt en de Fase‑scope (zie §6).
5. Review en Apply alleen diffs binnen scope. Weiger elk voorstel dat een frozen pad raakt.

**Gate**
6. Bepaal welke paden nu frozen worden en zet die in `LOCKS/Fx.include.txt`.
7. Genereer lock (hard) en commit (buiten Cursor‑soft beleid).
8. Kopieer dezelfde paden naar `.cursorrules` onder *FROZEN PATHS* en commit.

**Door**
9. Nieuwe branch voor volgende fase. Herhaal.

---

## 6) Prompt‑bibliotheek
**Prefix (altijd bovenaan)**
```
Respecteer .cursorrules in de repo‑root. Als een voorstel een frozen pad raakt, STOP en print exact: LOCK VIOLATION: <path>. Geef géén diffs voor frozen paden.
```
**Fase‑scope (sjabloon)**
```
Werk ALLEEN binnen deze fase in de volgende paden:
<kopieer lijst uit het buildplan>
Alles buiten deze lijst en alle frozen paden in .cursorrules blijven ongewijzigd.
```
**Review‑guard**
```
Toon unified diffs per bestand. Geen refactors of cosmetische wijzigingen buiten scope.
```

---

## 7) Synchronisatie met locks
1. Gate bereikt → vul `LOCKS/Fx.include.txt` met paden die frozen worden.
2. Genereer `LOCKS/Fx.lock.json` (hard). 
3. Update `.cursorrules` met exact dezelfde paden (soft). 
4. Commit beide samen. Tag optioneel `vX.Y.Z‑Fx`.

---

## 8) Validatie
**Soft**: start een taak die opzettelijk een frozen pad wil wijzigen → agent hoort te weigeren met “LOCK VIOLATION”.

**Hard**: voer de lock‑validator en/of pre‑commit in je repo uit. Voorbeeld:
```
npm run lock:check
```

---

## 9) Optioneel: generator voor `.cursorrules`
**PowerShell (Windows)**
```powershell
param([Parameter(Mandatory=$true)][string]$Phase)
$inc = "LOCKS/$Phase.include.txt"
if(-not (Test-Path $inc)){ throw "Include-file ontbreekt: $inc" }
$paths = Get-Content $inc | ? {$_ -and $_[0] -ne '#'}
$header = @'
# Cursor Rules — SOFT LOCK (generated)
POLICY: FROZEN PATHS (READ-ONLY)
Do NOT edit, refactor, move, rename, or propose diffs for these globs:
- LOCKS/*.lock.json
- pbiviz.json
- capabilities.json
- src/locales/*.json
'@
$body = ($paths | ForEach-Object { "- $_" }) -join "`n"
$footer = @'
ON VIOLATION
If any proposed change touches a frozen path, STOP and output exactly:
LOCK VIOLATION: <path>
'@
@($header,$body,$footer) -join "`n" | Set-Content .cursorrules -Encoding utf8
".cursorrules bijgewerkt vanuit $inc"
```

**Node (ESM)**
```js
import { readFileSync, writeFileSync } from 'fs';
const phase = process.argv[2];
if(!phase) throw new Error('usage: node tools/rules-from-include.mjs F3');
const inc = `LOCKS/${phase}.include.txt`;
const base = `# Cursor Rules — SOFT LOCK (generated)
POLICY: FROZEN PATHS (READ-ONLY)
Do NOT edit, refactor, move, rename, or propose diffs for these globs:
- LOCKS/*.lock.json
- pbiviz.json
- capabilities.json
- src/locales/*.json
`;
const extra = readFileSync(inc,'utf8').split('
').map(s=>s.trim()).filter(Boolean).map(p=>`- ${p}`).join('
');
const foot = `
ON VIOLATION
If any proposed change touches a frozen path, STOP and output exactly:
LOCK VIOLATION: <path>
`;
writeFileSync('.cursorrules', base+extra+foot);
console.log('updated .cursorrules from', inc);
```

---

## 10) Troubleshooting
- Agent negeert regels → voeg de Prefix‑prompt toe en verfijn de glob in `.cursorrules`.
- Te brede glob → specifieker maken per bestand.
- Diff buiten scope → reject, prompt aanscherpen, opnieuw laten voorstellen.

---

## 11) Checklist per gate (soft‑kant)
- [ ] `LOCKS/Fx.include.txt` compleet
- [ ] `.cursorrules` bijgewerkt met dezelfde paden
- [ ] Soft test uitgevoerd → “LOCK VIOLATION” bij poging tot edit
- [ ] Hard check groen (`npm run lock:check`)
- [ ] Commit en tag gereed

---

## 12) Voorbeeld na F2
**LOCKS/F2.include.txt**
```
src/components/Landing.tsx
src/styles/base.css
```
**.cursorrules** (relevant deel)
```
POLICY: FROZEN PATHS (READ-ONLY)
Do NOT edit, refactor, move, rename, or propose diffs for these globs:
- LOCKS/*.lock.json
- pbiviz.json
- capabilities.json
- src/locales/*.json
- src/components/Landing.tsx
- src/styles/base.css
```

---

## 13) Short commands
```bash
# Gate: lock genereren en committen (hard) + cursorrules updaten (soft)
fx=F3 && npm run lock:gen -- $fx && git add LOCKS/$fx.* .cursorrules && git commit -m "$fx: lock"

# Soft check: vraag wijziging op frozen pad in Cursor → verwacht LOCK VIOLATION
# Hard check:
npm run lock:check
```

