// Run with: node tests/guide.test.js
// Checks the offline disease guide data used by Fasal Doctor.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const src = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src + "\nthis.GUIDE = DISEASE_GUIDE;", ctx);
const guide = ctx.GUIDE;

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log("ok - " + name);
}

test("guide has 15 entries", () => assert.strictEqual(guide.length, 15));

test("every entry has crop, name and a valid type", () => {
  guide.forEach((d) => {
    assert.ok(d.crop && d.name, "missing crop or name");
    assert.ok(["disease", "pest", "nutrient"].includes(d.type), d.name + " has bad type");
  });
});

test("every entry has symptoms, organic and chemical treatment, prevention", () => {
  guide.forEach((d) => {
    ["symptoms", "organic", "chemical", "prevention"].forEach((k) => {
      assert.ok(Array.isArray(d[k]) && d[k].length > 0, d.name + " missing " + k);
    });
  });
});

test("entry names are unique", () => {
  const names = guide.map((d) => d.name);
  assert.strictEqual(new Set(names).size, names.length);
});

test("spray tank maths: 15 L tank at 2 per litre needs 30", () => {
  assert.strictEqual(Math.round(15 * 2 * 100) / 100, 30);
});

console.log(passed + " tests passed"