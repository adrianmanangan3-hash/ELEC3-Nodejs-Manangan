# N6 Middleware and API Testing

This project extends the N5 students API with a request logger and JSON content-type middleware. Run `npm start` to listen at `http://localhost:8002`, and run `npm test` for endpoint checks. Data is held in memory and resets when the server restarts.

The written explanation is in [N6_answers.docx](N6_answers.docx).

The endpoints are the same as the [N5 API](../n5-api/README.md): `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PUT /api/students/:id`, and `DELETE /api/students/:id`.

Use the API Testing section in the parent [Set2 README](../README.md) to exercise all five operations. Save screenshots of the Postman or Thunder Client requests and the terminal logger output in `screenshots/`.
