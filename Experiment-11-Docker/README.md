# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Write a `Dockerfile` for a Node.js and MongoDB Express API, build a Docker image, and run the container locally using runtime environment variables.

## Steps to Run
1. Generate `package-lock.json` (required by `npm ci` inside the Dockerfile):
   ```bash
   cd Experiment-11-Docker
   npm install
   ```
2. Build the Docker image:
   ```bash
   docker build -t fsd-student-api .
   ```
3. Run the container (pass your real URI at runtime; never hardcode secrets in the Dockerfile):
   ```bash
   docker run --name student-api -d -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
   ```
4. Verify container status and logs:
   ```bash
   docker ps
   docker logs student-api
   ```
5. Test `http://localhost:3000/` (should return `Student API is running`) and `http://localhost:3000/students`.
6. Clean up after verification:
   ```bash
   docker stop student-api
   docker rm student-api
   ```

## Result
The Node.js + MongoDB REST API was containerized using an official `node:22-alpine` base image, built as `fsd-student-api`, and executed with mapped port `3000` and runtime environment variables.

## Screenshot
Save the Docker build, `docker ps`, logs, and API output screenshot as `../output/Experiment-11.png`.
