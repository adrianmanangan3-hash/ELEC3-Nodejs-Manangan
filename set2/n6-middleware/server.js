const http = require("node:http");

const sampleStudents = [
  { id: 1, name: "Alex Reyes", section: "ELEC 3", year: 2 },
  { id: 2, name: "Jamie Cruz", section: "ELEC 3", year: 2 },
  { id: 3, name: "Taylor Santos", section: "ELEC 4", year: 3 },
];
const maxBodyBytes = 1024 * 1024;

function loggerMiddleware(request, response, next) {
  console.log(`${request.method} ${request.url} ${new Date().toISOString()}`);
  next();
}

function jsonContentTypeMiddleware(request, response, next) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  next();
}

function runMiddleware(request, response, middleware, handler) {
  let index = 0;

  function next() {
    const current = middleware[index++];
    if (current) {
      current(request, response, next);
    } else {
      handler(request, response);
    }
  }

  next();
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode);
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

function routeRequest(request, response, students, getNextId) {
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
    readJsonBody(request)
      .then((body) => {
        if (!body || typeof body !== "object" || Array.isArray(body) || typeof body.name !== "string" || !body.name.trim()) {
          sendJson(response, 400, { message: "A non-empty name is required" });
          return;
        }

        const student = { ...body, id: getNextId(), name: body.name.trim() };
        students.push(student);
        sendJson(response, 201, student);
      })
      .catch((error) => {
        if (!response.destroyed) {
          sendJson(response, error.statusCode || 400, { message: error.message });
        }
      });
    return;
  }

  if (request.method === "PUT" && hasValidId) {
    const index = students.findIndex((item) => item.id === id);
    if (index === -1) {
      sendJson(response, 404, { message: "Student not found" });
      return;
    }

    readJsonBody(request)
      .then((body) => {
        if (!body || typeof body !== "object" || Array.isArray(body)) {
          sendJson(response, 400, { message: "Request body must be a JSON object" });
          return;
        }

        students[index] = { ...students[index], ...body, id };
        sendJson(response, 200, students[index]);
      })
      .catch((error) => {
        if (!response.destroyed) {
          sendJson(response, error.statusCode || 400, { message: error.message });
        }
      });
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
}

function createServer(initialStudents = sampleStudents) {
  const students = initialStudents.map((student) => ({ ...student }));
  let nextId = Math.max(0, ...students.map((student) => student.id)) + 1;
  const middleware = [loggerMiddleware, jsonContentTypeMiddleware];

  return http.createServer((request, response) => {
    runMiddleware(request, response, middleware, (req, res) => {
      routeRequest(req, res, students, () => nextId++);
    });
  });
}

if (require.main === module) {
  createServer().listen(8002, () => {
    console.log("N6 API is running at http://localhost:8002");
  });
}

module.exports = {
  createServer,
  jsonContentTypeMiddleware,
  loggerMiddleware,
};
