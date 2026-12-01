import Hero from "../components/Hero";
import SkillCard from "../components/SkillCard";
import Kartu from "../components/Kartu";
import Footer from "../components/footer";

export default function Home() {
  const daftarKeahlian = [
    { nama: "HTML", level: "Menengah" },
    { nama: "CSS", level: "Menengah" },
    { nama: "Git dan GitHub", level: "Dasar" },
    { nama: "Desain poster dengan Canva", level: "Mahir" },
    { nama: "JavaScript", level: "Dasar" },
  ];

  const jadwalBelajar = [
    { hari: "Senin", waktu: "17.00 - 19.00", kegiatan: "Membaca ulang modul" },
    { hari: "Selasa", waktu: "19.00 - 21.00", kegiatan: "Mengerjakan tugas praktik" },
    { hari: "Kamis", waktu: "13.00 - 15.00", kegiatan: "Merekam video dan menulis laporan" },
  ];

  return (
    <>
      <main className="container">
        <Hero />

        <Kartu judul="Tentang Saya">
          <p>
            Saya tinggal di malang dan senang mencoba hal baru di dunia teknologi. Saya ingin
            membuat website yang bermanfaat untuk sekolah dan UMKM di sekitar rumah.
          </p>
        </Kartu>

        <div className="grid-2">
          <Kartu judul="Hobi">
            <ul>
              <li>Menari</li>
              <li>Scroll tik tok</li>
              <li>Menddengar musik</li>
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <ul>
              <li>Belajar HTML dan CSS setiap hari</li>
              <li>Membuat proyek website sederhana</li>
              <li>Berlatih JavaScript</li>
              <li>Mempublikasikan proyek di GitHub</li>
            </ul>
          </Kartu>
        </div>

        <Kartu judul="Keahlian">
          <div className="skill-grid">
            {daftarKeahlian.map((skill, index) => (
              <SkillCard key={index} nama={skill.nama} level={skill.level} />
            ))}
          </div>
          <p className="skill-count">Jumlah skill: {daftarKeahlian.length}</p>
        </Kartu>

        <Kartu judul="Jadwal Belajar">
          <p className="table-subtitle">Jadwal belajar mandiri setiap minggu</p>
          <table>
            <thead>
              <tr>
                <th>Hari</th>
                <th>Waktu</th>
                <th>Kegiatan</th>
              </tr>
            </thead>
            <tbody>
              {jadwalBelajar.map((item, index) => (
                <tr key={index}>
                  <td>{item.hari}</td>
                  <td>{item.waktu}</td>
                  <td>{item.kegiatan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Kartu>
      </main>

      <Footer />
    </>
  );
}