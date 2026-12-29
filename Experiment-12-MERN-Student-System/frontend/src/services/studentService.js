const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000").replace(/\/$/, "");
const STUDENTS_URL = `${API_BASE_URL}/api/students`;

async function parseResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export async function getStudents() {
  const res = await fetch(STUDENTS_URL);
  return parseResponse(res);
}

export async function addStudent(student) {
  const res = await fetch(STUDENTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  return parseResponse(res);
}

export async function updateStudent(id, updates) {
  const res = await fetch(`${STUDENTS_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates)
  });
  return parseResponse(res);
}

export async function deleteStudent(id) {
  const res = await fetch(`${STUDENTS_URL}/${id}`, {
    method: "DELETE"
  });
  return parseResponse(res);
}
