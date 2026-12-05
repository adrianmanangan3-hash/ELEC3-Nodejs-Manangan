# N5 REST-style API

Start the API with `npm start`; it listens at `http://localhost:8001`. The in-memory students list starts with three sample records and resets whenever the server restarts.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/students` | Return all students. |
| GET | `/api/students/:id` | Return one student, or a 404 JSON response if the id does not exist. |
| POST | `/api/students` | Add a student from a JSON body and return it with status 201. Send at least `{"name":"Sam Lee"}`. |
| PUT | `/api/students/:id` | Update an existing student using fields in a JSON body. |
| DELETE | `/api/students/:id` | Remove an existing student. |

All responses use JSON. Missing records return 404, malformed JSON or invalid input returns 400, and unsupported methods return 405.
