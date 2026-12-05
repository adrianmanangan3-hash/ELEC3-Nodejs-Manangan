# ELEC 3 - Node.js Activities

**Student:** Adrian Romeo D. Manangan  
**Course:** ELEC 3 - Node.js

This repository contains the Node.js activities for Set 1 and Set 2. It demonstrates npm setup, Node.js modules, command-line applications, a basic HTTP server, REST-style APIs, middleware, testing, and API testing tools.

## Activities

| Activity | Description | Project |
| --- | --- | --- |
| N1 | npm project setup and package installation | [Set1/n1-setup](Set1/n1-setup/) |
| N2 | Modular calculator with `process.argv` | [Set1/n2-calculator](Set1/n2-calculator/) |
| N3 | File manager using `fs` and `path` | [Set1/n3-file-manager](Set1/n3-file-manager/) |
| N4 | Basic HTTP server and browser routes | [set2/n4-server](set2/n4-server/) |
| N5 | REST-style students API with CRUD operations | [set2/n5-api](set2/n5-api/) |
| N6 | Students API with middleware and API tests | [set2/n6-middleware](set2/n6-middleware/) |

## Requirements

- [Node.js](https://nodejs.org/) 18 or later
- npm
- A browser
- Postman or Thunder Client (for N5 and N6)

## Quick Start

Clone the repository and open it in a terminal:

```powershell
git clone https://github.com/adrianmanangan3-hash/ELEC3-Nodejs-Manangan.git
cd ELEC3-Nodejs-Manangan
```

Run the projects from their directories as shown below.

### N1 - Project Setup

```powershell
cd Set1/n1-setup
npm install
npm start
```

### N2 - Calculator

```powershell
cd Set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8 4
node index.js divide 12 0
node index.js power 12 8
```

Supported operations: `add`, `subtract`, `multiply`, `divide`, and `average`. The final two commands demonstrate division by zero and an unknown operation.

### N3 - File Manager

```powershell
cd Set1/n3-file-manager
node index.js create readme-demo.txt "Hello"
node index.js read readme-demo.txt
node index.js update readme-demo.txt "More text"
node index.js list
node index.js delete readme-demo.txt
```

### N4 - Basic HTTP Server

```powershell
cd set2/n4-server
npm start
```

Open `http://localhost:8000/`, `/about`, `/contact`, or `/unknown`.

### N5 - REST API

```powershell
cd set2/n5-api
npm start
```

The API is available at `http://localhost:8001`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Example request body:

```json
{
  "name": "Sam Lee",
  "section": "ELEC 3",
  "year": 2
}
```

Run `npm test` in the N5 directory to test the API.

### N6 - Middleware and API Testing

```powershell
cd set2/n6-middleware
npm start
```

The API is available at `http://localhost:8002`. It accepts the same five CRUD operations as N5 and logs each request to the terminal.

Run `npm test` in the N6 directory to test the middleware and endpoints.

## Testing and API Requests

You can run the tests included with N5 and N6:

```powershell
cd set2/n5-api
npm test

cd ../n6-middleware
npm test
```

For N6, send requests to `http://localhost:8002` using Postman or Thunder Client:

1. `GET /api/students`
2. `GET /api/students/1`
3. `POST /api/students`
4. `PUT /api/students/1`
5. `DELETE /api/students/1`

## Screenshots

### N1

![N1 npm start output](Set1/n1-setup/screenshot/n1screenshot.png)

### N2

![N2 calculator output](Set1/n2-calculator/screenshot/n2screenshot.png)

### N3

![N3 file manager output](Set1/n3-file-manager/screenshot/n3screenshot.png)

### N4

![N4 home page](set2/n4-server/screenshots/home.png)
![N4 about page](set2/n4-server/screenshots/about.png)
![N4 contact page](set2/n4-server/screenshots/contact.png)
![N4 404 page](set2/n4-server/screenshots/not-found.png)

### N5

![N5 API running](set2/n5-api/screenshots/api_running.png)
![N5 GET all students](set2/n5-api/screenshots/get.png)
![N5 GET student by ID](set2/n5-api/screenshots/getbyID.png)
![N5 POST student](set2/n5-api/screenshots/post.png)
![N5 PUT student](set2/n5-api/screenshots/put.png)
![N5 DELETE student](set2/n5-api/screenshots/deletebyID.png)

### N6

![N6 server running](set2/n6-middleware/screenshots/running_n6.png)
![N6 GET all students](set2/n6-middleware/screenshots/get_n6.png)
![N6 GET student by ID](set2/n6-middleware/screenshots/getbyid_n6.png)
![N6 POST student](set2/n6-middleware/screenshots/post_n6.png)
![N6 PUT student](set2/n6-middleware/screenshots/put_n6.png)
