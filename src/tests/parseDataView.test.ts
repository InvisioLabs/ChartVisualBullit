declare const process: { argv?: string[] } | undefined;

import powerbi from "powerbi-visuals-api";
import { parseDataView } from "../data/parseDataView";

type TestCase = {
  name: string;
  fn: () => void;
};

const tests: TestCase[] = [];

function test(name: string, fn: () => void) {
  tests.push({ name, fn });
}

function assertDeepEqual(actual: unknown, expected: unknown, message: string) {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    throw new Error(`${message}\nExpected: ${expectedJson}\nReceived: ${actualJson}`);
  }
}

function assert(condition: unknown, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

test("returns no-data when the categorical payload is missing", () => {
  assertDeepEqual(parseDataView(undefined), { ok: false, reason: "no-data" }, "undefined dataview should be flagged as no-data");
  assertDeepEqual(parseDataView({} as powerbi.DataView), { ok: false, reason: "no-data" }, "empty dataview should be flagged as no-data");
});

test("identifies when categories exist but measures are missing", () => {
  const dv = {
    categorical: {
      categories: [
        {
          values: ["A"]
        }
      ],
      values: undefined
    }
  } as unknown as powerbi.DataView;

  assertDeepEqual(parseDataView(dv), { ok: false, reason: "missing-measures" }, "category without measures should be missing-measures");
});

test("flags measure columns without any data rows", () => {
  const dv = {
    categorical: {
      values: [
        {
          source: { displayName: "Actual" },
          values: []
        }
      ]
    }
  } as unknown as powerbi.DataView;

  assertDeepEqual(parseDataView(dv), { ok: false, reason: "empty-measure-values" }, "empty measure arrays should be flagged");
});

test("returns the category and measures when data is available", () => {
  const dv = {
    categorical: {
      categories: [
        {
          values: ["North"],
          source: { displayName: "Region" }
        }
      ],
      values: [
        {
          source: { displayName: "Actual" },
          values: [125]
        },
        {
          source: { displayName: "Comparison" },
          values: [150]
        }
      ]
    }
  } as unknown as powerbi.DataView;

  const parsed = parseDataView(dv);
  assert(parsed.ok, "parsed result should be ok");
  if (parsed.ok) {
    assertDeepEqual(parsed.category?.values, ["North"], "category values should match input");
    assert(parsed.values.length === 2, "expected two measure columns");
    assert(parsed.values[0].values?.[0] === 125, "actual first value should match");
    assert(parsed.values[1].values?.[0] === 150, "comparison first value should match");
  }
});

function run() {
  let passed = 0;
  for (const { name, fn } of tests) {
    try {
      fn();
      passed += 1;
      console.log(`✔ ${name}`);
    } catch (error) {
      console.error(`✖ ${name}`);
      throw error;
    }
  }
  console.log(`\n${passed}/${tests.length} tests passed`);
}

if (typeof process !== "undefined" && Array.isArray(process.argv)) {
  const scriptPath = process.argv[1] || "";
  if (scriptPath.includes("parseDataView.test")) {
    run();
  }
}

export { test, run };
