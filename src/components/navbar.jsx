export default function Navbar({ namaBrand }) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
      <strong className="text-lg font-bold text-gray-900">{namaBrand}</strong>
      <div className="flex gap-6 text-sm font-medium text-gray-600">
        <a href="#tentang" className="hover:text-blue-600 transition">Tentang</a>
        <a href="#proyek" className="hover:text-blue-600 transition">Proyek</a>
        <a href="#kontak" className="hover:text-blue-600 transition">Kontak</a>
      </div>
    </nav>
  );
}