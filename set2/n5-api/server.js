const http = require("node:http");

const sampleStudents = [
  { id: 1, name: "Alex Reyes", section: "ELEC 3", year: 2 },
  { id: 2, name: "Jamie Cruz", section: "ELEC 3", year: 2 },
  { id: 3, name: "Taylor Santos", section: "ELEC 4", year: 3 },
];
const maxBodyBytes = 1024 * 1024;

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    let bodySize = 0;
    let tooLarge = false;

    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      if (tooLarge) {
        return;
      }

      bodySize += Buffer.byteLength(chunk);
      if (bodySize > maxBodyBytes) {
        tooLarge = true;
        return;
      }
      body += chunk;
    });
    request.on("end", () => {
      if (tooLarge) {
        reject(Object.assign(new Error("Request body is too large"), { statusCode: 413 }));
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch {
        reject(Object.assign(new Error("Request body must be valid JSON"), { statusCode: 400 }));
      }
    });
    request.on("error", reject);
  });
}

function createServer(initialStudents = sampleStudents) {
  const students = initialStudents.map((student) => ({ ...student }));
  let nextId = Math.max(0, ...students.map((student) => student.id)) + 1;

  return http.createServer(async (request, response) => {
    const pathname = new URL(request.url, "http://localhost").pathname;
    const match = pathname.match(/^\/api\/students(?:\/([^/]+))?$/);

    if (!match) {
      sendJson(response, 404, { message: "Route not found" });
      return;
    }

    const id = match[1] === undefined ? undefined : Number(match[1]);
    const hasValidId = id !== undefined && Number.isSafeInteger(id) && id > 0;
    if (match[1] !== undefined && !hasValidId) {
      sendJson(response, 404, { message: "Student not found" });
      return;
    }

    if (request.method === "GET" && id === undefined) {
      sendJson(response, 200, students);
      return;
    }

    if (request.method === "GET" && hasValidId) {
      const student = students.find((item) => item.id === id);
      sendJson(response, student ? 200 : 404, student || { message: "Student not found" });
      return;
    }

    if (request.method === "POST" && id === undefined) {
      try {
        const body = await readJsonBody(request);
        if (!body || typeof body !== "object" || Array.isArray(body) || typeof body.name !== "string" || !body.name.trim()) {
          sendJson(response, 400, { message: "A non-empty name is required" });
          return;
        }

        const student = { ...body, id: nextId++, name: body.name.trim() };
        students.push(student);
        sendJson(response, 201, student);
      } catch (error) {
        sendJson(response, error.statusCode || 400, { message: error.message });
      }
      return;
    }

    if (request.method === "PUT" && hasValidId) {
      const index = students.findIndex((item) => item.id === id);
      if (index === -1) {
        sendJson(response, 404, { message: "Student not found" });
        return;
      }

      try {
        const body = await readJsonBody(request);
        if (!body || typeof body !== "object" || Array.isArray(body)) {
          sendJson(response, 400, { message: "Request body must be a JSON object" });
          return;
        }

        students[index] = { ...students[index], ...body, id };
        sendJson(response, 200, students[index]);
      } catch (error) {
        sendJson(response, error.statusCode || 400, { message: error.message });
      }
      return;
    }

    if (request.method === "DELETE" && hasValidId) {
      const index = students.findIndex((item) => item.id === id);
      if (index === -1) {
        sendJson(response, 404, { message: "Student not found" });
        return;
      }

      const [student] = students.splice(index, 1);
      sendJson(response, 200, { message: "Student deleted", student });
      return;
    }

    const allowedMethods = id === undefined ? ["GET", "POST"] : ["GET", "PUT", "DELETE"];
    response.setHeader("Allow", allowedMethods.join(", "));
    sendJson(response, 405, { message: "Method not allowed" });
  });
}

if (require.main === module) {
  createServer().listen(8001, () => {
    console.log("N5 API is running at http://localhost:8001");
  });
}

module.exports = { createServer };
