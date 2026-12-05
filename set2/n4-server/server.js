const http = require("node:http");

const pages = {
  "/": {
    title: "Home",
    body: "<h1>Adrian Romeo D. Manangan</h1><p>ELEC 3 - Node.js</p>",
  },
  "/about": {
    title: "About",
    body: "<h1>About Me</h1><p>I am an ELEC 3 student interested in learning Node.js and backend development.</p>",
  },
  "/contact": {
    title: "Contact",
    body: "<h1>Contact</h1><p>Thank you for visiting my page.</p>",
  },
};

function createServer() {
  return http.createServer((request, response) => {
    const pathname = new URL(request.url, "http://localhost").pathname;
    const page = pages[pathname];
    const statusCode = page ? 200 : 404;
    const content = page
      ? `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${page.title}</title></head><body>${page.body}</body></html>`
      : '<!doctype html><html lang="en"><head><meta charset="utf-8"><title> 404 Not Found</title></head><body><h1>Page not found</h1></body></html>';

    response.writeHead(statusCode, {
      "Content-Type": "text/html; charset=utf-8",
    });
    response.end(content);
  });
}

if (require.main === module) {
  createServer().listen(8000, () => {
    console.log("N4 server is running at http://localhost:8000");
  });
}

module.exports = { createServer };
