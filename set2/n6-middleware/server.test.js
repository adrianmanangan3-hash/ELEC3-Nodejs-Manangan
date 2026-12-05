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

test("runs JSON middleware for all five CRUD endpoints", async () => {
  const list = await request("/api/students");
  assert.equal(list.response.status, 200);
  assert.match(list.response.headers.get("content-type"), /^application\/json/);

  const created = await request("/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Sam Lee" }),
  });
  assert.equal(created.response.status, 201);
  assert.match(created.response.headers.get("content-type"), /^application\/json/);

  const fetched = await request(`/api/students/${created.body.id}`);
  assert.equal(fetched.response.status, 200);
  assert.match(fetched.response.headers.get("content-type"), /^application\/json/);

  const updated = await request(`/api/students/${created.body.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ section: "ELEC 4" }),
  });
  assert.equal(updated.response.status, 200);
  assert.match(updated.response.headers.get("content-type"), /^application\/json/);

  const deleted = await request(`/api/students/${created.body.id}`, { method: "DELETE" });
  assert.equal(deleted.response.status, 200);
  assert.match(deleted.response.headers.get("content-type"), /^application\/json/);
});

test("returns JSON 404 responses for missing routes and records", async () => {
  const missingRecord = await request("/api/students/99");
  assert.equal(missingRecord.response.status, 404);
  assert.match(missingRecord.response.headers.get("content-type"), /^application\/json/);

  const missingRoute = await request("/unknown");
  assert.equal(missingRoute.response.status, 404);
  assert.match(missingRoute.response.headers.get("content-type"), /^application\/json/);
});
