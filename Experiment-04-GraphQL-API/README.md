# Experiment 4: Building a Basic GraphQL API

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Set up a basic GraphQL API integrated with Express.js (`express-graphql`) with a `Student` schema, query resolvers, and GraphiQL interface.

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser and execute the queries below.

## Sample Queries & Expected Output
### 1. All students
```graphql
query {
  students {
    id
    name
    age
    branch
  }
}
```
```json
{
  "data": {
    "students": [
      { "id": "1", "name": "Aarav", "age": 20, "branch": "CSE" },
      { "id": "2", "name": "Diya", "age": 21, "branch": "IT" }
    ]
  }
}
```

### 2. Single student by ID
```graphql
query {
  student(id: "1") {
    name
    branch
  }
}
```
```json
{
  "data": {
    "student": {
      "name": "Aarav",
      "branch": "CSE"
    }
  }
}
```

## Result
A GraphQL endpoint was built using Express.js, `graphql`, and `express-graphql`. Both list (`students`) and filtered (`student(id: "1")`) queries returned only the requested fields.

## Screenshot
Save the GraphiQL screenshot as `../output/Experiment-04.png`.
