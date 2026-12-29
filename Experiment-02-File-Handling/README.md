# Experiment 2: File Handling Using the Node.js `fs` Module

**Course Outcome:** CO2 | **Knowledge Level:** K3

## Aim
Perform asynchronous Create, Read, Update (append), and Delete (CRUD) operations on a file using the promise-based Node.js `fs` module with `try/catch` error handling.

## Steps to Run
```bash
cd Experiment-02-File-Handling
node file-crud.js
```
Or:
```bash
npm start
```

> To inspect `notes.txt` manually before it is removed, temporarily comment out the `await unlink(filePath)` line.

## Expected Output
```text
File created.
Original content:
FSD Workshop-I

Updated content:
FSD Workshop-I
Learning Node.js file system module.

File deleted.
Verification: notes.txt is no longer present after the program completes.
```

## Result
Asynchronous file CRUD operations (`writeFile`, `readFile`, `appendFile`, and `unlink`) were executed successfully using `node:fs/promises` with `try/catch` error handling.

## Screenshot
Save the terminal screenshot as `../output/Experiment-02.png`.
