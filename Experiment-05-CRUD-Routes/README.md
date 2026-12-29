# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create routes handling `GET`, `POST`, `PUT`, and `DELETE` requests using the built-in Node.js `http` module with in-memory JSON CRUD operations and proper HTTP status codes.

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```
Use Postman (select **Body → raw → JSON** for `POST` and `PUT`) or `curl` to test the routes below.

## Endpoints

| Method | Endpoint | Request Body | Expected Status |
| --- | --- | --- | :---: |
| `GET` | `/students` | — | `200 OK` |
| `POST` | `/students` | `{"name":"Diya","age":21}` | `201 Created` |
| `PUT` | `/students/:id` | `{"name":"Diya Sharma","age":22}` | `200 OK` |
| `DELETE` | `/students/:id` | — | `200 OK` |

> In-memory data resets whenever the server stops. Replace `:id` with the numeric `id` returned by `POST /students`.

## Result
In-memory CRUD routing for `/students` was implemented using only Node.js built-in `http`, with JSON parsing, validation (`400`), missing-resource checks (`404`), and proper success responses (`200`/`201`).

## Screenshots
Save Postman screenshots in `../output/` as:
- `Experiment-05-GET.png`
- `Experiment-05-POST.png`
- `Experiment-05-PUT.png`
- `Experiment-05-DELETE.png`
