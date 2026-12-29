# Experiment 7: MongoDB Database and Collection Setup

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
Install or connect to MongoDB (locally or via MongoDB Atlas) and create a database named `studentDB` with a collection named `students`.

## Steps to Run
### Option A — MongoDB Atlas
1. Sign in to MongoDB Atlas, create a project and a free cluster.
2. Create a database user with a strong password.
3. Add your IP address under **Network Access**.
4. Copy the `mongosh` connection string from **Connect → Shell** and connect.

### Option B — Local MongoDB
1. Start the local MongoDB service (`mongod`).
2. Open a terminal and run `mongosh`.

### Run the Setup Script
```bash
cd Experiment-07-MongoDB-Setup
mongosh --file setup.mongodb.js
```
Or enter the commands interactively in `mongosh`:
```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})
show dbs
show collections
db.students.find()
```

> MongoDB persists a database once at least one document is inserted.

## Result
The `studentDB` database and `students` collection were created, a sample document was inserted, and the record was verified using `find()`.

## Screenshot
Save the `mongosh` / Atlas screenshot as `../output/Experiment-07.png`.
