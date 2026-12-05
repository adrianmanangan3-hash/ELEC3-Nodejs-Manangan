# Set 2 - Node.js

This set contains the N4 basic HTTP server, N5 REST-style API, and N6 middleware/API testing projects.

| Assignment | Folder | Run |
| --- | --- | --- |
| N4 - Basic HTTP Server | [n4-server](n4-server/) | `cd set2/n4-server` then `npm start` |
| N5 - REST-style API | [n5-api](n5-api/) | `cd set2/n5-api` then `npm start` |
| N6 - Middleware and API Testing | [n6-middleware](n6-middleware/) | `cd set2/n6-middleware` then `npm start` |

Run each project's tests with `npm test`. N4 listens on port 8000, N5 on 8001, and N6 on 8002 so they can be run at the same time.

## N4 browser pages

With N4 running, visit `http://localhost:8000/`, `/about`, `/contact`, and `/unknown` for the home, about, contact, and 404 pages.

## N6 API testing

With N6 running, use Postman or Thunder Client at `http://localhost:8002`:

1. `GET /api/students`
2. `GET /api/students/1`
3. `POST /api/students` with JSON body `{"name":"Sam Lee","section":"ELEC 3","year":2}`
4. `PUT /api/students/1` with JSON body `{"section":"ELEC 4"}`
5. `DELETE /api/students/1`

Capture one successful request and response for each operation, along with terminal output showing the logger, and save those screenshots in `n6-middleware/screenshots/`. Capture N4 screenshots with the browser address bar visible.
