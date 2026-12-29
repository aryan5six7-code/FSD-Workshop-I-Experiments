# Experiment 8: MongoDB CRUD Operations Using `mongosh`

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
Perform `insertMany()`, `find()` (with `$gt`), `updateOne()` (with `$set`), and `deleteOne()` CRUD operations on `studentDB.students` using `mongosh`.

## Steps to Run
Ensure MongoDB is running (locally or via Atlas), then run:
```bash
cd Experiment-08-Mongosh-CRUD
mongosh --file crud.mongodb.js
```
For MongoDB Atlas:
```bash
mongosh "<YOUR_ATLAS_CONNECTION_STRING>" --file crud.mongodb.js
```

## Expected Operations
1. Inserts 5 student documents (`CSE101`–`CSE105`).
2. Retrieves students where `age > 20` using `{ age: { $gt: 20 } }` (`Diya`, `Kabir`, `Rohan`).
3. Updates `CSE102` (`Diya`) age from `21` to `22` using `$set`.
4. Deletes `CSE104` (`Meera`) using `deleteOne()`.
5. Displays the remaining 4 student records.

## Result
Multiple documents were inserted, filtered with `$gt`, updated with `$set`, and deleted using `deleteOne()` in `studentDB.students`.

## Screenshot
Save the `mongosh` output screenshot as `../output/Experiment-08.png`.
