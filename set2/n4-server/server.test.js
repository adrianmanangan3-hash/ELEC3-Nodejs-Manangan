const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const { createServer } = require("./server");

const server = createServer();
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("serves the three pages as HTML", async (t) => {
  for (const [route, expectedText] of [
    ["/", "Adrian Romeo D. Manangan"],
    ["/about", "About Me"],
    ["/contact", "Contact"],
  ]) {
    await t.test(route, async () => {
      const response = await fetch(`${baseUrl}${route}`);
      assert.equal(response.status, 200);
      assert.match(response.headers.get("content-type"), /^text\/html/);
      assert.match(await response.text(), new RegExp(expectedText));
    });
  }
});

test("returns a 404 HTML page for unknown routes", async () => {
  const response = await fetch(`${baseUrl}/missing`);
  assert.equal(response.status, 404);
  assert.match(response.headers.get("content-type"), /^text\/html/);
  assert.match(await response.text(), /Page not found/);
});

test("matches routes independently of query strings", async () => {
  const response = await fetch(`${baseUrl}/about?from=browser`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /About Me/);
});
