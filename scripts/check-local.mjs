import assert from "node:assert/strict";

// Terminal-only HTTP checks. This never launches or controls a browser.
const origin = "http://127.0.0.1:3000";
const pages = [
  ["/", 200, "A little time"],
  ["/about", 200, "Silvana"],
  ["/products", 200, "OUR PRODUCT SELECTION"],
  ["/book", 200, "Your appointment is confirmed"],
  ["/this-page-does-not-exist", 404, "PAGE NOT FOUND"],
];

for (const [path, status, content] of pages) {
  const response = await fetch(`${origin}${path}`);
  const html = await response.text();
  assert.equal(response.status, status, `Unexpected status for ${path}`);
  assert.ok(html.includes(content), `Missing content on ${path}`);
  assert.ok(html.includes('lang="en"'), `Missing page language on ${path}`);
  assert.ok(html.includes('id="main"'), `Missing main landmark on ${path}`);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `Expected one main heading on ${path}`);
  console.log(`PASS ${path}: ${status}, expected content and document structure`);
}
