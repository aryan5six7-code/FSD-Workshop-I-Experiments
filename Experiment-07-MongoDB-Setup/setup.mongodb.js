// Experiment 7: MongoDB Database and Collection Setup
// Run in mongosh: load("setup.mongodb.js")
// Or paste these commands line-by-line into mongosh.

use("studentDB");

db.createCollection("students");

db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
});

print("Databases:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print("Collections in studentDB:");
printjson(db.getCollectionNames());

print("Documents in students:");
printjson(db.students.find().toArray());
