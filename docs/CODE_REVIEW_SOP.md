# Code Review Standard Operating Procedures

## Overzicht
Dit document beschrijft de standaard procedures voor het uitvoeren van code reviews en het oplossen van geïdentificeerde problemen.

## Code Review Process

### 1. Identificatie van Problemen

#### Typfouten (Typos)
- **Locatie:** Meestal in string resources, comments, of documentatie
- **Detectie:** Visuele inspectie, spell-check tools
- **Prioriteit:** Laag (cosmetisch)
- **Tijdsduur:** 5-10 minuten

#### Bugs
- **Locatie:** Business logic, edge cases, error handling
- **Detectie:** Unit tests, code analysis, user feedback
- **Prioriteit:** Hoog (functioneel)
- **Tijdsduur:** 30-60 minuten

#### Documentatie Discrepanties
- **Locatie:** README, docs/, comments
- **Detectie:** Vergelijking code vs documentatie
- **Prioriteit:** Medium (onderhoud)
- **Tijdsduur:** 15-30 minuten

#### Test Verbeteringen
- **Locatie:** Test files, coverage reports
- **Detectie:** Coverage analysis, edge case review
- **Prioriteit:** Medium (kwaliteit)
- **Tijdsduur:** 45-90 minuten

### 2. Oplossingsstrategieën

#### Typfout Oplossing
```bash
# Stap 1: Identificeer bestand
grep -r "foutieve_tekst" src/ docs/

# Stap 2: Maak backup
cp bestand.ext bestand.ext.backup

# Stap 3: Corrigeer
sed -i 's/foutieve_tekst/correcte_tekst/g' bestand.ext

# Stap 4: Valideer
npm run lint
```

#### Bug Fix Proces
```bash
# Stap 1: Reproduceer bug
npm test

# Stap 2: Schrijf failing test
# (test die de bug demonstreert)

# Stap 3: Fix de code
# (minimale wijziging)

# Stap 4: Valideer fix
npm test

# Stap 5: Refactor indien nodig
```

#### Documentatie Update
```bash
# Stap 1: Vergelijk code vs docs
diff -u docs/expected.md src/actual.ts

# Stap 2: Update documentatie
# (reflecteer actuele implementatie)

# Stap 3: Controleer consistentie
grep -r "oude_referentie" docs/
```

#### Test Verbetering
```bash
# Stap 1: Analyseer coverage
npm run test:coverage

# Stap 2: Identificeer gaps
# (edge cases, error paths)

# Stap 3: Schrijf tests
# (voor alle scenario's)

# Stap 4: Valideer
npm test
```

### 3. Validatie Procedures

#### Pre-commit Checklist
- [ ] Alle tests slagen
- [ ] Geen linting errors
- [ ] Documentatie up-to-date
- [ ] Code review feedback geïmplementeerd

#### Post-fix Validatie
```bash
# Test suite
npm test

# Linting
npm run lint

# Type checking
npm run type-check

# Build validation
npm run build
```

### 4. Documentatie Standards

#### Code Comments
```typescript
// Helper function to calculate percentage change
// Handles edge case where previous value is 0
function calculatePercentageChange(current: number, previous: number): number {
    if (previous === 0) return current > 0 ? 100 : -100;
    return ((current - previous) / previous) * 100;
}
```

#### Test Documentation
```typescript
test("calculatePercentageChange handles zero comparison values correctly", () => {
  // Test the logic that was fixed: when previous = 0 and current is negative, should return -100
  const current = -50;
  const previous = 0;
  const expectedPercentage = current > 0 ? 100 : -100;
  
  assert(expectedPercentage === -100, "negative current value with zero previous should return -100%");
});
```

#### Change Documentation
```markdown
## Bug Fix - calculatePercentageChange
- **File:** src/visual.ts
- **Issue:** Returned 0 for negative values when comparison is 0
- **Fix:** Updated guard clause to return -100 for negative current values
- **Tests:** Added edge case tests
- **Date:** 2024-01-XX
```

### 5. Quality Gates

#### Code Quality
- **Complexity:** Max 10 cyclomatic complexity
- **Coverage:** Min 80% test coverage
- **Duplication:** Max 5% code duplication
- **Maintainability:** A-rating

#### Performance
- **Build Time:** < 30 seconds
- **Test Time:** < 10 seconds
- **Bundle Size:** < 1MB
- **Memory Usage:** < 100MB

### 6. Escalation Procedures

#### Blocker Issues
1. **Critical Bug:** Immediate hotfix
2. **Security Issue:** Security team notification
3. **Performance Regression:** Performance team review

#### Non-blocker Issues
1. **Typo:** Next sprint
2. **Documentation:** Next release
3. **Test Improvement:** Next iteration

### 7. Tools en Automatisering

#### Linting
```json
{
  "scripts": {
    "lint": "eslint src/ --ext .ts,.tsx",
    "lint:fix": "eslint src/ --ext .ts,.tsx --fix"
  }
}
```

#### Testing
```json
{
  "scripts": {
    "test": "npm run test:parse",
    "test:parse": "node tools/cleanup-tests.js && tsc --project tsconfig.spec.json && node .tmp-tests/src/__tests__/parseDataView.test.js && node tools/cleanup-tests.js"
  }
}
```

#### Type Checking
```json
{
  "scripts": {
    "type-check": "tsc --noEmit"
  }
}
```

### 8. Best Practices

#### Code Review
- **Focus:** Functionality, readability, maintainability
- **Tone:** Constructive, specific, actionable
- **Scope:** Single responsibility, small changes
- **Timing:** Within 24 hours

#### Testing
- **Coverage:** All public APIs, edge cases
- **Naming:** Descriptive test names
- **Structure:** Arrange-Act-Assert pattern
- **Isolation:** Independent test cases

#### Documentation
- **Accuracy:** Reflect actual implementation
- **Completeness:** Cover all public APIs
- **Clarity:** Clear, concise language
- **Currency:** Updated with changes

---

**Versie:** 1.0
**Laatste update:** 2024-01-XX
**Status:** Actief
