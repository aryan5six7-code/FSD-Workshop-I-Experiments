import http from "node:http";

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 }
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw.trim()) {
        reject(new Error("Request body is required"));
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const path = url.pathname;
  const method = req.method;

  // GET /students
  if (method === "GET" && path === "/students") {
    return sendJson(res, 200, students);
  }

  // POST /students
  if (method === "POST" && path === "/students") {
    try {
      const body = await readJsonBody(req);
      if (typeof body.name !== "string" || !body.name.trim() || typeof body.age !== "number" || body.age <= 0) {
        return sendJson(res, 400, { message: "Valid 'name' (string) and 'age' (positive number) are required" });
      }
      const newStudent = {
        id: Date.now(),
        name: body.name.trim(),
        age: body.age
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }

  // Match /students/:id
  const idMatch = path.match(/^\/students\/(\d+)$/);
  if (idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);

    // PUT /students/:id
    if (method === "PUT") {
      if (index === -1) {
        return sendJson(res, 404, { message: "Student not found" });
      }
      try {
        const body = await readJsonBody(req);
        if (
          (body.name !== undefined && (typeof body.name !== "string" || !body.name.trim())) ||
          (body.age !== undefined && (typeof body.age !== "number" || body.age <= 0))
        ) {
          return sendJson(res, 400, { message: "Invalid 'name' or 'age' value" });
        }
        students[index] = {
          ...students[index],
          ...(body.name !== undefined ? { name: body.name.trim() } : {}),
          ...(body.age !== undefined ? { age: body.age } : {})
        };
        return sendJson(res, 200, students[index]);
      } catch (error) {
        return sendJson(res, 400, { message: error.message });
      }
    }

    // DELETE /students/:id
    if (method === "DELETE") {
      if (index === -1) {
        return sendJson(res, 404, { message: "Student not found" });
      }
      students.splice(index, 1);
      return sendJson(res, 200, { message: "Student deleted" });
    }
  }

  // Fallback 404
  return sendJson(res, 404, { message: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`CRUD server running at http://localhost:${PORT}`);
});
