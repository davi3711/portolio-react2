import Navbar from './components/navbar';
import Hero from './components/hero';
import KartuProyek from './components/cardProject';

export default function App() {
  const daftarProyek = [
    {
      id: 1,
      judul: 'Web Sistem Inventaris',
      teknologi: 'Laravel & MySQL',
      deskripsi: 'Aplikasi pencatatan barang masuk dan keluar untuk admin.'
    },
    {
      id: 2,
      judul: 'Web Profil Pribadi',
      teknologi: 'React & Tailwind',
      deskripsi: 'Halaman portofolio interaktif berbasis komponen.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-4xl mx-auto">
        <Navbar namaBrand="Portofolio.ku" />

        <Hero
          nama="Muhamad Davi Najamudin Ansori"
          peran="Front-End Developer"
          deskripsi="Sedang mendalami React sebagai fondasi sebelum membangun aplikasi modern dengan Next.js."
        />

        <section id="proyek" className="px-6 py-8">
          <h2 className="text-2xl font-bold text-gray-900">Proyek Saya</h2>
          <div className="flex flex-wrap gap-4 mt-5">
            {daftarProyek.map((item) => (
              <KartuProyek
                key={item.id}
                judul={item.judul}
                teknologi={item.teknologi}
                deskripsi={item.deskripsi}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}


// import { useState } from 'react';

//INI BELAJAR USESTATE
// function App() {
//   const [nama, setNama] = useState('Budi');
//   const [skor, setSkor] = useState(0);

//   return (
//     <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
//       <h1>Halo, {nama}!</h1>
//       <p>Skor kamu saat ini: <strong>{skor}</strong></p>

//       <button onClick={() => setSkor(skor + 10)}>
//         +10 Skor
//       </button>

//       <button
//         onClick={() => setSkor(0)}
//         style={{ marginLeft: '8px' }}
//       >
//         Reset
//       </button>

//       <div style={{ marginTop: '16px' }}>
//         <input
//           type="text"
//           value={nama}
//           onChange={(e) => setNama(e.target.value)}
//           placeholder="Ketik nama baru..."
//         />
//       </div>
//     </div>
//   );
// }


//INI ADALAH PROPS
// function ItemTugas({ judul, onHapus }) {
//   return (
//     <li>
//       <span>{judul}</span>
//       <button onClick={onHapus} style={{ marginLeft: '8px' }}>
//         Hapus
//       </button>
//     </li>
//   );
// }

// function App() {
//   const [tugas, setTugas] = useState(['Belajar Props', 'Coba .map()']);

//   const hapusTugas = (indexTarget) => {
//     setTugas(tugas.filter((_, index) => index !== indexTarget));
//   };

//   return (
//     <ul>
//       {tugas.map((item, index) => (
//         <ItemTugas
//           key={index}
//           judul={item}
//           onHapus={() => hapusTugas(index)}
//         />
//       ))}
//     </ul>
//   );
// }



//TOMBOL
// function MyButton() {
//   return(
//     <button>
//     aku adalah tombol
//     </button>
//   );
// }

// export default function MyApp(){
//   return (
//     <div>
//       <h1>Welcome to my app</h1>
//       <MyButton />
//     </div>
//   );
// }

// export default App;


