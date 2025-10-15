# Standard Operating Procedures (SOP)

## Code Review Follow-up Process

### 1. Typfout (Typo) Resolution SOP

**Procedure:**
1. Identificeer het bestand met de typfout
2. Lees het bestand om de context te begrijpen
3. Vervang de foutieve tekst met de correcte vertaling
4. Controleer op linting errors
5. Test de wijziging

**Voorbeeld:**
- **Bestand:** `stringResources/nl-NL/resources.resjson`
- **Probleem:** "tutorials" in Nederlandse context
- **Oplossing:** Vervangen door "zelfstudies"
- **Validatie:** Geen linting errors

### 2. Bug Fix SOP

**Procedure:**
1. Analyseer de bug in de code
2. Identificeer de root cause
3. Implementeer de fix met minimale impact
4. Test de fix met edge cases
5. Voeg unit tests toe voor preventie van regressie

**Voorbeeld:**
- **Bestand:** `src/visual.ts`
- **Probleem:** `calculatePercentageChange` retourneerde 0 voor negatieve waarden bij nulreferentie
- **Root Cause:** Guard clause behandelde alleen positieve waarden correct
- **Fix:** `return current > 0 ? 100 : -100;`
- **Validatie:** Unit tests toegevoegd

### 3. Documentatie Update SOP

**Procedure:**
1. Vergelijk documentatie met actuele implementatie
2. Identificeer discrepanties
3. Update documentatie om implementatie te reflecteren
4. Controleer consistentie in alle relevante bestanden

**Voorbeeld:**
- **Bestand:** `docs/audit-findings.md`
- **Probleem:** Verwees naar `DataPreview` component
- **Realiteit:** Code rendert `KpiPillRows`
- **Fix:** Update documentatie naar correcte componentnaam

### 4. Test Improvement SOP

**Procedure:**
1. Analyseer bestaande test coverage
2. Identificeer ontbrekende edge cases
3. Schrijf tests voor alle scenario's
4. Valideer dat alle tests slagen
5. Documenteer test cases

**Voorbeeld:**
- **Functie:** `mapDataViewToKpiRows`
- **Ontbrekende tests:** Zero comparison values, negative deltas
- **Toegevoegde tests:** 6 nieuwe test cases
- **Validatie:** 10/10 tests slagen

## Quality Assurance Checklist

### Pre-commit Checklist
- [ ] Alle linting errors opgelost
- [ ] Unit tests slagen (100% pass rate)
- [ ] Documentatie is up-to-date
- [ ] Code review feedback geïmplementeerd
- [ ] Edge cases getest

### Code Review Standards
- [ ] Typfouten gecorrigeerd
- [ ] Bugs gefixed met tests
- [ ] Documentatie consistent
- [ ] Test coverage verbeterd

## File Structure Standards

### Test Files
- Locatie: `src/__tests__/`
- Naming: `*.test.ts`
- Coverage: Alle publieke functies en edge cases

### Documentation
- Locatie: `docs/`
- Format: Markdown
- Updates: Bij elke wijziging

### Localization
- Locatie: `stringResources/[locale]/`
- Format: JSON
- Consistency: Alle strings vertaald

## Error Handling Standards

### Percentage Calculations
```typescript
function calculatePercentageChange(current: number, previous: number): number {
    if (previous === 0) return current > 0 ? 100 : -100;
    return ((current - previous) / previous) * 100;
}
```

### Data Validation
- Controleer op undefined/null waarden
- Valideer data structuren
- Return expliciete error states

## Testing Standards

### Test Structure
```typescript
test("descriptive test name", () => {
  // Arrange
  const input = createTestData();
  
  // Act
  const result = functionUnderTest(input);
  
  // Assert
  assert(result === expected, "descriptive error message");
});
```

### Edge Cases to Test
- Zero values
- Negative values
- Missing data
- Invalid inputs
- Boundary conditions

## Maintenance Procedures

### Regular Tasks
1. **Weekly:** Review open issues en PRs
2. **Monthly:** Update dependencies
3. **Quarterly:** Review test coverage
4. **Annually:** Update documentation

### Emergency Procedures
1. **Critical Bug:** Hotfix branch, immediate testing
2. **Security Issue:** Immediate patch, security review
3. **Performance Issue:** Profiling, optimization

## Communication Standards

### Code Review Comments
- Constructief en specifiek
- Verwijs naar bestanden en regels
- Geef concrete oplossingen
- Documenteer beslissingen

### Documentation Updates
- Update bij elke wijziging
- Gebruik consistente terminologie
- Inclusief voorbeelden waar mogelijk

---

**Laatste update:** $(date)
**Versie:** 1.0
**Status:** Actief
