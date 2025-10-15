# BUILDPLAN

**Doel**: stabiele custom visual met gefaseerde oplevering en harde freeze‑gates per fase. Alleen dit buildplan; geen extra prompts of scripts.

## 🎯 **HUIDIGE STATUS** (Laatste update: 2025-10-15)
- **✅ Voltooid**: F0-F7, F8, F9, F10, F11, F12, F13 (13/13 fasen)
- **⭕ Open**: —
- **Volgende focus**: —
- **Recent voltooid**: Tooltips implementatie compleet
 - Packaging validatie: pbiviz package geslaagd op 2025-10-15

**Kaders**
- React functionele componenten die al in de repo staan. Geen nieuwe npm‑dependencies.
- CSS stijl exact: `#00a6ff` en `#041a25`. Geen externe styling libraries.
- Doel API: `powerbi-visuals-api` ≥ 5.7.0. Tools: `pbiviz` 6.2.0.
- Altijd landing tonen bij missende/onjuiste binding. On‑object formatting actief.

**Recent Voltooide Verbeteringen**
- ✅ **Bug Fix**: `calculatePercentageChange` functie gefixed voor negatieve waarden bij nulreferentie
- ✅ **Typo Fix**: Nederlandse vertaling "tutorials" → "zelfstudies" in `stringResources/nl-NL/resources.resjson`
- ✅ **Documentatie**: Audit findings bijgewerkt met correcte `KpiPillRows` component referentie
- ✅ **Test Coverage**: Uitgebreide unit tests toegevoegd voor edge cases en error handling (10/10 tests slagen)
- ✅ **SOP Documentatie**: Complete Standard Operating Procedures toegevoegd voor code review, maintenance, en testing
- ✅ **Format Pane**: Complete implementatie met 5 secties (Font Settings, Actual, Comparisons, Delta's, Layout)
- ✅ **Layout Controls**: 5 layout parameters (Spacing, Padding, Top Spacing, Row Gap, Pill Height)
- ✅ **Delta Formatting**: Geavanceerde delta weergave met brackets, plus/minus, display types
- ✅ **Visual Styling**: Border en shadow verwijderd, moderne formatting model geïmplementeerd
- ✅ **Interactie & Selectie**: Selection manager, click handlers, context menu, keyboard navigation
- ✅ **Tooltips**: Native Power BI tooltip service, locale-aware formatting, comparison row tooltips
- ✅ **Accessibility (F8)**: ARIA‑labels, focusable list/listitem, high-contrast varianten (#00a6ff/#041a25)
- ✅ **Performance & diagnostiek (F10)**: Memoization, resize‑debounce (120ms), data‑fingerprint skip, timing logs, optionele debug logging voor weggefilterde rijen (NaN `deltaPct`).

---

## Gating & Freeze‑beleid
- **Freeze‑gate** aan einde van elke fase. Aangewezen bestanden worden *frozen*.
- **LOCK manifest**: `LOCKS/Fx.lock.json` met SHA256‑hashes van *frozen* bestanden.
- **Unfreeze** alleen via Change Request met impactanalyse; minimaal minor‑versie bump.

## Bestand‑voor‑bestand volgorde
1) `pbiviz.json` → 2) `capabilities.json` → 3) `src/locales/*` → 4) `src/styles/*.css` → 5) `src/components/Landing.tsx` → 6) `src/Visual.ts` → 7) `src/components/*KPI*.tsx` → 8) `src/format/*` → 9) `assets/*` → 10) `tests/docs`.

---

## Fase‑overzicht (afvinkbaar)

Legenda: ✅ Completed · ▶ Partial · ⭕ Open

| Fase | Onderwerp                               | Status | Kernblokker |
| ---- | ----------------------------------------| :----: | ----------- |
| F0   | Scope & baseline                        |  ✅    |             |
| F1   | Dev‑omgeving schoon en startbaar        |  ✅    |             |
| F2   | Visual skelet + landing                 |  ✅    |             |
| F3   | Data roles & DataView mappings          |  ✅    |             |
| F4   | Render‑pipeline                         |  ✅    |             |
| F5   | Format Pane: tekstformattering compleet |  ✅    |             |
| F6   | Interactie & selectie                   |  ✅    |             |
| F7   | Tooltips                                |  ✅    |             |
| F8   | Accessibility                           |  ✅    |             |
| F9   | Localisatie                             |  ✅    |             |
| F10  | Performance & diagnostiek               |  ✅    |             |
| F11  | Packaging & versiebeheer                |  ✅    |             |
| F12  | Tests: Desktop + Service                |  ✅    |             |
| F13  | Documentatie & overdracht               |  ✅    |             |

---

## F0 — Scope & Baseline → **Gate F0**
**Status**
- [x] Fase afgerond

**Taken**
- Kaders vastleggen: geen nieuwe deps, kleurpalet, landing‑beleid, API‑doel.
- Repo structuur en naming documenteren.

**Deliverables**
- `DOCS/BASELINE.md`, `STYLE_GUIDE.md`.

**Freeze**
- Locked: `DOCS/BASELINE.md`, `STYLE_GUIDE.md`.

---

## F1 — Dev‑omgeving schoon en startbaar → **Gate F1**
**Status**
- [x] Fase afgerond

**Taken**
- `npm ci`, cert check, poortconfig, Desktop Developer Mode.
- `pbiviz start` validatie.

**Deliverables**
- `DEV_SETUP.md`, bijgewerkte `pbiviz.json` (alleen indien nodig).

**Freeze**
- Locked: `pbiviz.json`, `DEV_SETUP.md`.

---

## F2 — Visual skelet + landing → **Gate F2**
**Status**
- [x] Fase afgerond

**Taken**
- Landing component met states *no‑data* en *invalid‑mapping*.
- `stringResources` structuur (array) + landing keys.
- Basistokens in CSS voor landing.

**Deliverables**
- `capabilities.json` (basis), `src/components/Landing.tsx`, `src/locales/*` (landing), `style/landing.less`.

**Freeze**
- Locked: landing UI‑structuur, resource keys voor landing, basisstijl tokens.

---

## F3 — Data roles & DataView mappings → **Gate F3**
**Status**
- [x] Fase afgerond

**Taken**
- Rollen: `category` (text, max 1), `valueCY`, `valuePY`, `valueBU` als measures.
- Type‑regels Required/Preferred en mappings.
- Foutkeys: `error.binding.missing`, `error.binding.types`.

**Deliverables**
- `capabilities.json` met definitieve dataRoles + mappings.

**Freeze**
- Locked: dataRoles‑ en mappings‑secties.

---

## F4 — Render‑pipeline → **Gate F4**
**Status**
- [x] Fase afgerond

**Taken**
- Lifecycle scheiden: constructor, update, enumerateObjectInstances.
- Idempotente render en fallbacks bij missende waarden.
- Resize gedrag stabiel.

**Deliverables**
- `src/Visual.ts`, kerncomponenten structuur, relevante CSS.

**Freeze**
- Locked: componenthiërarchie en publieke props van core components.

---

## F5 — Format Pane: tekstformattering → **Gate F5**
**Status**
- [x] Fase afgerond

**Taken**
- ✅ Tekstformatten per element: KPI‑waarden, delta's, kolomkoppen.
- ✅ Properties: `fontFamily`, `fontSize`, `fontWeight`, `color`, `alignment`.
- ✅ Mapping naar CSS‑variabelen en on‑object formatting.
- ✅ 5 secties geïmplementeerd: Font Settings, Actual, Comparisons, Delta's, Layout
- ✅ Geavanceerde delta formatting met brackets, plus/minus, display types
- ✅ Layout controls: Spacing, Padding, Top Spacing, Row Gap, Pill Height

**Deliverables**
- ✅ `capabilities.json` (objects), `src/settings.ts` mappings.
- ✅ Moderne Formatting Model implementatie
- ✅ Visual styling updates (border/shadow removal)

**Freeze**
- Locked: objectnamen, property keys, mappingcontract.

---

## F6 — Interactie & selectie → **Gate F6**
**Status**
- [ ] Fase afgerond

**Taken**
- Selectiemanager: single/multi‑select, clear op achtergrond.
- Contextmenu waar relevant.

**Deliverables**
- Event‑handlers in `Visual.ts`.

**Freeze**
- Locked: selectie‑events API‑oppervlak.

---

## F7 — Tooltips → **Gate F7**
**Status**
- [x] Fase afgerond

**Taken**
- ✅ Standaard tooltips, locale‑bewuste getalformatten.
- ✅ Native Power BI tooltip service integratie
- ✅ Tooltip data voor comparison rows
- ✅ Hover events en tooltip positioning
- ✅ Locale-aware number formatting

**Deliverables**
- ✅ Tooltip service integratie + payload builders.
- ✅ Tooltip data in KpiRow interface
- ✅ Mouse event handlers in KpiPillRows component
- ✅ supportsTooltips in capabilities.json

**Freeze**
- Locked: tooltip payload‑schema en registratielocatie.

---

## F8 — Accessibility → **Gate F8**
**Status**
- [x] Fase afgerond

**Taken**
- ARIA‑labels per element, keyboard nav, high contrast CSS.

**Deliverables**
- Labels in code, stijlen, `ACCESSIBILITY.md`.

**Freeze**
- Locked: ARIA‑contracten en focusvolgorde.

---

## F9 — Localisatie → **Gate F9**
**Status**
- [x] Fase afgerond

**Taken**
- NL/EN resourcebundels compleet. Geen hard‑coded UI‑strings.

**Deliverables**
- `src/locales/nl.json`, `src/locales/en.json`.

**Freeze**
- Locked: bestaande keys (toevoegen mag; hernoemen niet).

---

## F10 — Performance & diagnostiek → **Gate F10**
**Status**
- [x] Fase afgerond

**Taken**
- Minimaliseer DOM updates, memoization, resize debounce/throttle.
- Diagnose logging voor DEV.

**Deliverables**
- Memoized `KpiPillRows` via `React.memo`.
- Debounced resize (120ms) met `ResizeObserver` in `Visual.ts` (documented keuze: 120ms i.v.m. balans tussen responsiviteit en thrash).
- Data fingerprinting skip in `update` om onnodige renders te vermijden.
- Timing logs in `update` (landing/no rows/rows) + optionele debug logging voor weggefilterde rijen (NaN `deltaPct`).

**Freeze**
- Locked: perf‑helpers en contracten.

---

## F11 — Packaging & versiebeheer → **Gate F11**
**Status**
- [x] Fase afgerond

**Taken**
- API‑upgrade valideren. `pbiviz package` artefact.
- Semver + changelog.

**Deliverables**
- `dist/*.pbiviz`, `CHANGELOG.md`.
 - Packaging gevalideerd op 2025-10-15 via `npm run package` (pbiviz 6.2.0)

**Freeze**
- Locked: packaging config en versienummer van release.

---

## F12 — Tests: Desktop + Service → **Gate F12**
**Status**
- [x] Fase afgerond

**Taken**
- Smoke: binding, format pane, selectie, tooltip, resize, service.
- Unit tests voor `parseDataView` en `mapDataViewToKpiRows` functies.
- Edge case testing voor percentage calculations en zero values.
- Test coverage verbeterd tot 10/10 tests slagen.

**Deliverables**
- `src/__tests__/parseDataView.test.ts` met uitgebreide test coverage.
- Test suite voor edge cases en error handling.
- Bug fixes voor `calculatePercentageChange` functie.

**Freeze**
- Locked: test‑suite baseline, test coverage requirements.

---

## F13 — Documentatie & overdracht → **Gate F13**
**Status**
- [x] Fase afgerond

**Taken**
- README, RUNBOOK, lock‑workflow, bekende issues.
- Standard Operating Procedures (SOP) documentatie.
- Code review procedures en maintenance guidelines.
- Testing procedures en best practices.

**Deliverables**
- `README.md`, `RUNBOOK.md`.
- `docs/SOP.md` - Algemene Standard Operating Procedures.
- `docs/CODE_REVIEW_SOP.md` - Code review procedures.
- `docs/MAINTENANCE_SOP.md` - Onderhoud procedures.
- `docs/TESTING_SOP.md` - Test procedures.
- `docs/audit-findings.md` - Bijgewerkt met correcte component referenties.

**Freeze**
- Locked: documentatieversies behorend bij release, SOP procedures.

---

## Lock administratie
- `LOCKS/Fx.include.txt` → paden die bevroren worden in fase *x*.
- `LOCKS/Fx.lock.json` → hashes als bron van waarheid.
- Lock‑check verplicht in lokale workflow en CI.

## Acceptatiecriteria (eind)
- Opmaak exact volgens palet, tekstformatten per element.
- Landing als fallback bij missende/onjuiste binding.
- Toegankelijkheid: toetsenbord, ARIA, high contrast.
- Geen regressies door locks. `.pbiviz` installeerbaar in Desktop en Service.

## Volgende Stappen
**Alles afgerond.**

