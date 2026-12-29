// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run in mongosh: mongosh --file crud.mongodb.js

use("studentDB");

// Clean previous demo documents with the same roll numbers (optional)
db.students.deleteMany({
  rollNo: { $in: ["CSE101", "CSE102", "CSE103", "CSE104", "CSE105"] }
});

// 1. CREATE — Insert five student records
print("=== Insert Five Students ===");
printjson(
  db.students.insertMany([
    { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
    { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
    { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
    { rollNo: "CSE104", name: "Meera", age: 20, branch: "ELCE" },
    { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
  ])
);

// 2. READ — All students
print("=== All Students ===");
printjson(db.students.find().toArray());

// 3. READ — Students older than 20
print("=== Students Older Than 20 ===");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 4. UPDATE — Change Diya's age using $set
print("=== Update CSE102 Age to 22 ===");
printjson(
  db.students.updateOne(
    { rollNo: "CSE102" },
    { $set: { age: 22 } }
  )
);

print("=== Verify Updated Document (CSE102) ===");
printjson(db.students.findOne({ rollNo: "CSE102" }));

// 5. DELETE — Remove one student
print("=== Verify Target Before Delete (CSE104) ===");
printjson(db.students.findOne({ rollNo: "CSE104" }));

print("=== Delete CSE104 ===");
printjson(db.students.deleteOne({ rollNo: "CSE104" }));

// 6. Verify remaining records
print("=== Remaining Students ===");
printjson(db.students.find().toArray());
