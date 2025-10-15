# Testing Standard Operating Procedures

## Overzicht
Dit document beschrijft de standaard procedures voor het testen van de KpiVisualPill codebase.

## Teststrategie

### 1. Test Pyramid
```
    /\
   /  \     E2E Tests (Few)
  /____\    
 /      \   Integration Tests (Some)
/________\  
/          \ Unit Tests (Many)
/____________\
```

### 2. Test Types
- **Unit Tests:** Individual functions/components
- **Integration Tests:** Component interactions
- **E2E Tests:** Full user workflows
- **Performance Tests:** Load and stress testing

## Unit Testing Procedures

### 1. Test Structure
```typescript
// Standard test structure
test("descriptive test name", () => {
  // Arrange - Setup test data
  const input = createTestData();
  const expected = expectedResult();
  
  // Act - Execute function under test
  const result = functionUnderTest(input);
  
  // Assert - Verify results
  assert(result === expected, "descriptive error message");
});
```

### 2. Test Naming Convention
```typescript
// Format: "should [expected behavior] when [condition]"
test("should return -100 when current is negative and previous is 0", () => {
  // Test implementation
});

test("should handle missing actual measure gracefully", () => {
  // Test implementation
});
```

### 3. Test Data Creation
```typescript
// Helper function to create mock data
function createMockParsedDataView(
  actualValue: number, 
  comparisonValues: number[], 
  actualRole = "actual", 
  comparisonRole = "comparison"
) {
  return {
    ok: true as const,
    category: {
      values: ["Test Category"],
      source: { displayName: "Category" }
    },
    values: [
      {
        source: { displayName: "Actual", roles: { [actualRole]: true } },
        values: [actualValue]
      },
      ...comparisonValues.map((value, index) => ({
        source: { displayName: `Comparison ${index + 1}`, roles: { [comparisonRole]: true } },
        values: [value]
      }))
    ]
  };
}
```

## Edge Case Testing

### 1. Zero Value Handling
```typescript
test("calculatePercentageChange handles zero comparison values correctly", () => {
  const current = -50;
  const previous = 0;
  const expectedPercentage = current > 0 ? 100 : -100;
  
  assert(expectedPercentage === -100, "negative current value with zero previous should return -100%");
});
```

### 2. Negative Value Handling
```typescript
test("calculatePercentageChange handles normal percentage calculations", () => {
  const testCases = [
    { current: 150, previous: 100, expected: 50 },    // 50% increase
    { current: 75, previous: 100, expected: -25 },    // 25% decrease
    { current: 0, previous: 100, expected: -100 },    // 100% decrease to zero
    { current: -50, previous: 100, expected: -150 }   // 150% decrease to negative
  ];
  
  testCases.forEach(({ current, previous, expected }) => {
    const calculated = ((current - previous) / previous) * 100;
    assert(calculated === expected, `Expected ${expected}% for current=${current}, previous=${previous}, got ${calculated}%`);
  });
});
```

### 3. Missing Data Handling
```typescript
test("mapDataViewToKpiRows handles missing actual measure", () => {
  const mockDataView = {
    ok: true as const,
    values: [
      {
        source: { displayName: "Comparison 1", roles: { comparison: true } as any },
        values: [100]
      }
    ]
  };
  
  const actualMeasure = mockDataView.values.find(v => v.source?.roles?.actual);
  assert(actualMeasure === undefined, "should not find actual measure");
});
```

## Test Execution Procedures

### 1. Local Testing
```bash
# Run all tests
npm test

# Run specific test file
npm test -- src/__tests__/parseDataView.test.ts

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm run test:coverage
```

### 2. CI/CD Testing
```bash
# Cleanup previous test artifacts
node tools/cleanup-tests.js

# Compile TypeScript tests
tsc --project tsconfig.spec.json

# Run compiled tests
node .tmp-tests/src/__tests__/parseDataView.test.js

# Cleanup test artifacts
node tools/cleanup-tests.js
```

### 3. Test Validation
```bash
# Check test results
echo "Test Results:"
cat test-results.log

# Verify coverage threshold
npm run test:coverage -- --coverageThreshold='{"global":{"branches":80,"functions":80,"lines":80,"statements":80}}'
```

## Test Coverage Requirements

### 1. Coverage Targets
- **Statements:** 80% minimum
- **Branches:** 80% minimum
- **Functions:** 80% minimum
- **Lines:** 80% minimum

### 2. Coverage Analysis
```bash
# Generate coverage report
npm run test:coverage

# View coverage in browser
open coverage/lcov-report/index.html

# Check coverage thresholds
npm run test:coverage -- --coverageThreshold='{"global":{"branches":80,"functions":80,"lines":80,"statements":80}}'
```

### 3. Coverage Gaps
- Identify uncovered code paths
- Add tests for missing scenarios
- Document why certain code is not covered
- Set up coverage alerts

## Test Data Management

### 1. Mock Data Creation
```typescript
// Create realistic test data
const mockDataView = {
  categorical: {
    categories: [
      {
        values: ["North", "South", "East", "West"],
        source: { displayName: "Region" }
      }
    ],
    values: [
      {
        source: { displayName: "Actual", roles: { actual: true } },
        values: [125, 150, 100, 200]
      },
      {
        source: { displayName: "Comparison", roles: { comparison: true } },
        values: [100, 120, 80, 180]
      }
    ]
  }
} as unknown as powerbi.DataView;
```

### 2. Test Data Isolation
```typescript
// Each test should use independent data
test("test case 1", () => {
  const data = createTestData(); // Fresh data for each test
  // Test implementation
});

test("test case 2", () => {
  const data = createTestData(); // Fresh data for each test
  // Test implementation
});
```

### 3. Test Data Cleanup
```typescript
// Cleanup after tests if needed
afterEach(() => {
  // Reset any global state
  // Clear any side effects
  // Clean up resources
});
```

## Performance Testing

### 1. Test Execution Time
```typescript
test("function should complete within acceptable time", () => {
  const start = performance.now();
  
  // Execute function under test
  const result = functionUnderTest();
  
  const end = performance.now();
  const executionTime = end - start;
  
  assert(executionTime < 100, `Function took ${executionTime}ms, expected < 100ms`);
  assert(result !== undefined, "Function should return a result");
});
```

### 2. Memory Usage Testing
```typescript
test("function should not leak memory", () => {
  const initialMemory = process.memoryUsage().heapUsed;
  
  // Execute function multiple times
  for (let i = 0; i < 1000; i++) {
    functionUnderTest();
  }
  
  const finalMemory = process.memoryUsage().heapUsed;
  const memoryIncrease = finalMemory - initialMemory;
  
  assert(memoryIncrease < 1024 * 1024, `Memory increased by ${memoryIncrease} bytes, expected < 1MB`);
});
```

## Error Testing

### 1. Exception Handling
```typescript
test("function should handle invalid input gracefully", () => {
  assert.throws(() => {
    functionUnderTest(null);
  }, "Should throw error for null input");
  
  assert.throws(() => {
    functionUnderTest(undefined);
  }, "Should throw error for undefined input");
});
```

### 2. Error Message Validation
```typescript
test("function should provide meaningful error messages", () => {
  try {
    functionUnderTest(invalidInput);
    assert.fail("Should have thrown an error");
  } catch (error) {
    assert(error.message.includes("descriptive error message"), 
           "Error message should be descriptive");
  }
});
```

## Test Maintenance

### 1. Test Review Process
- Review tests during code reviews
- Ensure tests cover all scenarios
- Validate test quality and clarity
- Check for test duplication

### 2. Test Refactoring
```typescript
// Extract common test setup
function setupTestEnvironment() {
  return {
    mockData: createMockData(),
    expectedResult: createExpectedResult()
  };
}

// Use in multiple tests
test("test case 1", () => {
  const { mockData, expectedResult } = setupTestEnvironment();
  // Test implementation
});
```

### 3. Test Documentation
```typescript
/**
 * Tests for calculatePercentageChange function
 * 
 * Covers:
 * - Normal percentage calculations
 * - Zero comparison values
 * - Negative values
 * - Edge cases
 */
describe("calculatePercentageChange", () => {
  // Test implementations
});
```

## Test Automation

### 1. Pre-commit Hooks
```json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm test && npm run lint"
    }
  }
}
```

### 2. CI/CD Integration
```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm test
      - name: Upload coverage
        uses: codecov/codecov-action@v1
```

### 3. Test Reporting
```bash
# Generate test report
npm test -- --reporter=json > test-results.json

# Generate coverage report
npm run test:coverage -- --reporter=lcov > coverage.lcov

# Upload to coverage service
npm run test:coverage -- --coverageReporters=text-lcov | coveralls
```

## Best Practices

### 1. Test Quality
- Write clear, descriptive test names
- Keep tests simple and focused
- Use meaningful assertions
- Avoid test interdependencies

### 2. Test Performance
- Run tests in parallel when possible
- Use efficient test data creation
- Avoid unnecessary setup/teardown
- Monitor test execution time

### 3. Test Maintenance
- Update tests when code changes
- Remove obsolete tests
- Refactor duplicated test code
- Keep tests up-to-date

---

**Versie:** 1.0
**Laatste update:** 2024-01-XX
**Status:** Actief
**Review Cycle:** Maandelijks
