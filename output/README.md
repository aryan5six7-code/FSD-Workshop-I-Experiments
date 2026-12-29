# Output Screenshots Checklist

Save genuine screenshots of your verified terminal outputs, browser pages, MongoDB shell results, Postman/API tests, Docker containers, and Render deployment in this folder.

| Experiment | Suggested Filename(s) | What to Capture |
| :---: | --- | --- |
| 1 | `Experiment-01.png` | Terminal output of `node event-demo.js` |
| 2 | `Experiment-02.png` | Terminal output of `node file-crud.js` showing create, read, update, delete |
| 3 | `Experiment-03.png` | Terminal + browser/Postman showing `Hello World`, `200 OK`, `Content-Type`, and `X-Workshop` |
| 4 | `Experiment-04.png` | GraphiQL at `http://localhost:4000/graphql` executing both `students` and `student(id: "1")` queries |
| 5 | `Experiment-05-GET.png`, `Experiment-05-POST.png`, `Experiment-05-PUT.png`, `Experiment-05-DELETE.png` | Postman responses for all 4 CRUD methods |
| 6 | `Experiment-06.png` | Browser output for `/`, `/about`, `/contact`, and `404` on `/services` |
| 7 | `Experiment-07.png` | `mongosh` or Atlas showing `studentDB`, `students` collection, and inserted document |
| 8 | `Experiment-08.png` | `mongosh` output for `insertMany`, `find({ age: { $gt: 20 } })`, `updateOne`, and `deleteOne` |
| 9 | `Experiment-09-POST.png`, `Experiment-09-GET.png`, `Experiment-09-PUT.png`, `Experiment-09-DELETE.png` | Server terminal (`MongoDB connected`) + Postman CRUD tests |
| 10 | `Experiment-10.png` | GitHub repository page and `git log --oneline` showing clean commits without `.env` or `node_modules` |
| 11 | `Experiment-11.png` | `docker build`, `docker run`, `docker ps`, and API response at `http://localhost:3000/` |
| 12 | `Experiment-12.png` | Local/deployed Student Management System UI, API health/CRUD check, and MongoDB persistence |
