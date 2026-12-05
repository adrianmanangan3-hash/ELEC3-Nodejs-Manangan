const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const { createServer } = require("./server");

const server = createServer([{ id: 1, name: "Alex Reyes", section: "ELEC 3" }]);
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

async function request(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  return { response, body: await response.json() };
}

test("supports the students collection and full CRUD lifecycle", async () => {
  const list = await request("/api/students");
  assert.equal(list.response.status, 200);
  assert.equal(list.body.length, 1);

  const created = await request("/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Sam Lee", section: "ELEC 3" }),
  });
  assert.equal(created.response.status, 201);
  assert.equal(created.body.id, 2);

  const fetched = await request(`/api/students/${created.body.id}`);
  assert.equal(fetched.response.status, 200);
  assert.equal(fetched.body.name, "Sam Lee");

  const updated = await request(`/api/students/${created.body.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Sam Updated" }),
  });
  assert.equal(updated.response.status, 200);
  assert.equal(updated.body.name, "Sam Updated");

  const deleted = await request(`/api/students/${created.body.id}`, { method: "DELETE" });
  assert.equal(deleted.response.status, 200);
  assert.equal((await request(`/api/students/${created.body.id}`)).response.status, 404);
});

test("returns JSON errors for missing records, invalid JSON, and unsupported methods", async () => {
  const missing = await request("/api/students/99");
  assert.equal(missing.response.status, 404);
  assert.equal(typeof missing.body.message, "string");

  const invalid = await request("/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{",
  });
  assert.equal(invalid.response.status, 400);
  assert.match(invalid.response.headers.get("content-type"), /^application\/json/);

  const unsupported = await request("/api/students", { method: "PATCH" });
  assert.equal(unsupported.response.status, 405);
  assert.equal(unsupported.response.headers.get("allow"), "GET, POST");
});
