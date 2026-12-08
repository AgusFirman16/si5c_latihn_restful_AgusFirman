import { useEffect, useState } from 'react';
const prodi = [
  { _id: '1', kode: 'SI', nama: 'Sistem Informasi' },
  { _id: '2', kode: 'TI', nama: 'Teknik Informatika' },
  { _id: '3', kode: 'DKV', nama: 'Desain Komunikasi Visual' },
  { _id: '4', kode: 'MJ', nama: 'Manajemen' },
  { _id: '5', kode: 'AK', nama: 'Akuntansi' },
  { _id: '6', kode: 'ILKOM', nama: 'Ilmu Komputer' },
  { _id: '7', kode: 'TE', nama: 'Teknik Elektro' }
];

function TabelProdi({ data }) {
  return (
    <div className="kartu tabel-wrap">
      <table>
        <thead>
          <tr><th>Kode</th><th>Nama</th></tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p._id}>
              <td><b>{p.kode}</b></td>
              <td>{p.nama}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


export default function App() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    fetch('/api/prodi') //panggil api prodi
      .then((res) => {
        if (!res.ok) throw new Error(`Gagal memuat (HTTP ${res.status})`);
        return res.json();
      })
      .then((data) => setProdi(data)) //respon dari api akan disimpan di state prodi
      .catch((err) => setError(err.message)) //jika terjadi error, error akan disimpan di state error
      .finally(() => setLoading(false)); //mengubah vvalue loading menjadi false setelah data berhasil diambil atau terjadi error
  }, []);


  return (
    <main className="konten">
      {/* <h1>Program Studi</h1>
      <p className="redup">Ada {prodi.length} prodi.</p>
      <ul>
        {prodi.map((p) => (
          <li key={p._id}>{p.kode} — {p.nama}</li>
        ))}
      </ul>
      <TabelProdi data={prodi} /> */}

      {loading && <p className="redup">Memuat…</p>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && <TabelProdi data={prodi} />}
    </main>
  );
}