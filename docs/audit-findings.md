# Audit Findings

## Typfout (opgelost)
- **Locatie:** `src/settings.ts`, MIT-licentiecommentaar.
- **Probleem:** De tekst bevatte `""Software""` met dubbele aanhalingstekens rond *Software*, wat er uitzag als een tekstexportfout.
- **Oplossing:** Het commentaar is bijgewerkt zodat de tekst weer `"Software"` gebruikt.

## Bug (opgelost)
- **Locatie:** `src/visual.ts`, methode `update`.
- **Probleem:** Door de `return;` direct na het renderen van de landing-pagina werd de rest van de `update`-logica nooit uitgevoerd, waardoor echte data en formatteringsinstellingen nooit gerenderd werden.
- **Oplossing:** De `update`-methode gebruikt nu `parseDataView` om lege datasets te detecteren en rendert anders de nieuwe `KpiPillRows`-component.

## Documentatie/discrepantie (opgelost)
- **Locatie:** `stringResources/en-US/resources.resjson` en `stringResources/nl-NL/resources.resjson`.
- **Probleem:** De onboarding-tekst verwees naar een "Value"-veld, maar de visuele datarollen heten `Actual` en `Comparison` (zie `capabilities.json`). Dit kan gebruikers misleiden.
- **Oplossing:** Beide resourcebestanden verwijzen nu naar het veld Categorie en de metingen Actual en Comparison.

## Testverbetering (opgelost)
- **Locatie:** `src/visual.ts`, helper `parseDataView`.
- **Probleem:** Er waren geen unit-tests om te valideren dat `parseDataView` de verschillende no-data-scenario's correct herkent, waardoor regressies onopgemerkt konden blijven.
- **Oplossing:** Met geautomatiseerde tests voor `parseDataView` worden nu lege datasets, ontbrekende metingen en geldige data afgedekt.
