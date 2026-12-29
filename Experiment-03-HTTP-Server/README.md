# Experiment 3: Creating a Basic HTTP Server Using Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create a basic HTTP server using `http.createServer()` that responds with `"Hello World"` along with appropriate HTTP status code and response headers.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
node server.js
```
Then open `http://localhost:3000` in a browser or test with Postman / `curl -i http://localhost:3000`.  
Stop the server using `Ctrl + C`.

## Expected Output
- **Terminal:**
  ```text
  Server running at http://localhost:3000
  ```
- **Response:**
  ```text
  HTTP/1.1 200 OK
  Content-Type: text/plain; charset=utf-8
  X-Workshop: FSD-Workshop-I

  Hello World
  ```

## Result
A Node.js HTTP server was created on port `3000` using the built-in `http` module, returning status `200 OK`, custom header `X-Workshop: FSD-Workshop-I`, and response body `"Hello World"`.

## Screenshot
Save the terminal + browser/Postman screenshot as `../output/Experiment-03.png`.
