# Experiment 9: Developing a REST API Using Express and MongoDB

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Build a RESTful Student API using Express.js and MongoDB (via Mongoose) supporting `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id` with environment variables and error handling.

## Project Structure
```text
Experiment-09-REST-API/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Steps to Run
1. Install dependencies:
   ```bash
   cd Experiment-09-REST-API
   npm install
   ```
2. Copy `.env.example` to `.env` and configure `PORT` and `MONGODB_URI` (never commit `.env`):
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   ```
3. Start the server:
   ```bash
   node server.js
   ```

## API Endpoints

| Method | Route | Request Body | Status |
| --- | --- | --- | :---: |
| `POST` | `/students` | `{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}` | `201` |
| `GET` | `/students` | — | `200` |
| `PUT` | `/students/:id` | `{"age":21}` | `200` |
| `DELETE` | `/students/:id` | — | `200` |

## Result
An Express + Mongoose REST API connected to MongoDB via environment variables was developed with schema validation and full CRUD routes for student records.

## Screenshots
Save Postman screenshots in `../output/` as:
- `Experiment-09-POST.png`
- `Experiment-09-GET.png`
- `Experiment-09-PUT.png`
- `Experiment-09-DELETE.png`
