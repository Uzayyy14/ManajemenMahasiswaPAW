import React, { useState } from "react";

export default function AddStudent() {
  const [students, setStudents] = useState(() => {
    const data = localStorage.getItem("students");
    return data ? JSON.parse(data) : [];
  });

  const [form, setForm] = useState({ name: "", nim: "", major: "", year: "", email: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.nim) return alert("Nama dan NIM wajib diisi!");
    const newStudent = { id: Date.now(), ...form };
    const updated = [...students, newStudent];
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    alert("Mahasiswa berhasil ditambahkan!");
    setForm({ name: "", nim: "", major: "", year: "", email: "" });
  }

  return (
    <section className="add-student-container">
      <div className="form-wrapper">
        <h2>Tambah Mahasiswa Baru</h2>
        <p>Isi form berikut untuk menambah data mahasiswa baru ke sistem.</p>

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
            Tambah Mahasiswa
          </button>
        </form>
      </div>
    </section>
  );
}
