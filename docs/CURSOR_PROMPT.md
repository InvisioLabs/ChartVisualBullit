# Cursor Prompt — Herstel BUILDPLAN en vervolgacties

## Doel
Zorg dat het buildplan opnieuw gespiegeld wordt aan de actuele repository en lever direct uitvoerbare vervolgstappen (inclusief checks op packaging/tests) op.

## Contextpunten voor de agent
- `docs/BUILDPLAN.md` bevat nu een statische status (laatste update 2024-05-09) en moet worden geactualiseerd met de nieuwste push.
- Er is gemeld dat `pbiviz.json` ongeldig JSON is (mist afsluitende `}`) wat packaging blokkeert.
- De repo mist baseline/style-guide documentatie en een dev-setup gids.
- Tests (`src/__tests__/parseDataView.test.ts`) roepen de helper niet aan en valideren geen echte output.

## Prompt voor Cursor
Gebruik onderstaande prompt als “Workspace Command” of in een nieuw Chat-tabblad van Cursor:

```
Je werkt in de repo `KpiVisualPill`. Voer de volgende stappen secuur uit en commit in één logische bundel.

1. **State check**
   - Lees `docs/BUILDPLAN.md`, identificeer verouderde statusblokken en noteer welke fasen/ blockers achterhaald zijn door de nieuwste push.
   - Inspecteer `git status` en de relevante bronbestanden (`pbiviz.json`, `locks/`, `src/`, `docs/`).

2. **Herstel documentatie**
   - Actualiseer `docs/BUILDPLAN.md` met de realistische stand van zaken (pas datum, statustabel, directe opvolgtaken en faserapporten aan).
   - Voeg samenvattende verwijzingen toe naar ontbrekende baseline/style-guide en dev-setup documenten; neem korte actiepunten op.

3. **Validate packaging & tooling**
   - Corrigeer `pbiviz.json` naar geldige JSON; voer `npm run lint` en `npx pbiviz package` (of het equivalente script) uit om te bevestigen dat packaging opnieuw lukt.
   - Documenteer in het buildplan dat packaging is gevalideerd (met datum) of noteer blockers als het nog faalt.

4. **Tests verbeteren**
   - Pas `src/__tests__/parseDataView.test.ts` aan zodat `mapDataViewToKpiRows` daadwerkelijk wordt aangeroepen en assertions op de teruggegeven data doet (positief én negatief pad).
   - Voeg waar nodig exports of helpers toe in de broncode om de test te ondersteunen, maar houd de productiecode schoon van console-logging.

5. **Eindcontrole**
   - Voer `npm test` of het passende testscript uit en noteer resultaten in de commit message en documentatie.
   - Update/maak indien nodig `docs/DEV_SETUP.md` met actuele installatie- en run-instructies zodat nieuwe developers de test-/buildstappen kunnen reproduceren.

6. **Commit**
   - Maak één commit met een duidelijke boodschap (bijv. "Refresh build plan, fix packaging, harden tests").
   - Controleer dat alle gewijzigde bestanden bij het doel horen en push de branch.

Rapporteer tussentijdse bevindingen duidelijk in de diff (bijvoorbeeld nieuwe secties in documentatie) en verwijder dode code/logging.
```

> Let op: als een stap niet voltooid kan worden (bijv. packaging faalt door externe oorzaak), documenteer dit met exacte foutmelding in het buildplan en in de commitomschrijving.
