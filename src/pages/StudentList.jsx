import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("students");
    if (data) setStudents(JSON.parse(data));
  }, []);

  function handleDelete(id) {
    if (!confirm("Hapus mahasiswa ini?")) return;
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  }

  const filtered = students.filter((s) =>
    [s.name, s.nim, s.major, s.year, s.email]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section>
      <h2>Daftar Mahasiswa</h2>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Cari nama, NIM, jurusan..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="students-grid">
        {filtered.length === 0 ? (
          <p>Tidak ada data mahasiswa.</p>
        ) : (
          filtered.map((s) => (
            <div key={s.id} className="student-card">
              <h4>{s.name}</h4>
              <p><strong>NIM:</strong> {s.nim}</p>
              <p><strong>Jurusan:</strong> {s.major}</p>
              <p><strong>Angkatan:</strong> {s.year}</p>
              <p><strong>Email:</strong> {s.email}</p>
              <div className="card-footer">
                <Link className="btn small" to={`/edit/${s.id}`}>Edit</Link>
                <button className="btn small danger" onClick={() => handleDelete(s.id)}>Hapus</button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
