import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./services/studentService.js";

const initialForm = { rollNo: "", name: "", age: "", branch: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    try {
      setLoading(true);
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await addStudent({
        rollNo: form.rollNo.trim(),
        name: form.name.trim(),
        age: Number(form.age),
        branch: form.branch.trim()
      });
      setForm(initialForm);
      setMessage("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Student Management System</h1>
        <p>FSD Workshop-I (25VA351) — MERN, Docker &amp; Render</p>
      </header>

      <section className="card">
        <h2>Add Student</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input
            name="rollNo"
            placeholder="Roll No (e.g. CSE301)"
            value={form.rollNo}
            onChange={handleChange}
            required
          />
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="age"
            type="number"
            min="1"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            required
          />
          <input
            name="branch"
            placeholder="Branch (e.g. ELCE)"
            value={form.branch}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn-primary">
            Add Student
          </button>
        </form>
        {message && <p className="status success">{message}</p>}
        {error && <p className="status error">{error}</p>}
      </section>

      <section className="card">
        <h2>Students ({students.length})</h2>
        {loading ? (
          <p className="muted">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="muted">No student records yet. Add one above.</p>
        ) : (
          <ul className="student-list">
            {students.map((student) => (
              <li key={student._id} className="student-item">
                <span>
                  <strong>{student.rollNo}</strong> — {student.name} — {student.age} — {student.branch}
                </span>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => handleDelete(student._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
