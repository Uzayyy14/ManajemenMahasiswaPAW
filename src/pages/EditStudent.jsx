import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", nim: "", major: "", year: "", email: "" });

  useEffect(() => {
    const data = localStorage.getItem("students");
    if (data) {
      const all = JSON.parse(data);
      setStudents(all);
      const current = all.find((s) => s.id === Number(id));
      if (current) setForm(current);
    }
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const updated = students.map((s) => (s.id === Number(id) ? form : s));
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    alert("Data mahasiswa berhasil diperbarui!");
    navigate("/list");
  }

  return (
    <section className="hero">
      <div className="hero-text">
        <h2>Edit Data Mahasiswa</h2>
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nama Lengkap"
              required
            />
            <input
              name="nim"
              value={form.nim}
              onChange={handleChange}
              placeholder="NIM"
              required
            />
            <input
              name="major"
              value={form.major}
              onChange={handleChange}
              placeholder="Jurusan"
            />
            <input
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="Angkatan"
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />
          </div>
          <button className="btn" type="submit">
            Simpan Perubahan
          </button>
        </form>
      </div>
    </section>
  );
}
