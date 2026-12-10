export default function Hero({ nama, peran, deskripsi }) {
  return (
    <section id="tentang" className="py-16 px-6 text-center">
      <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
        Halo, saya {nama}
      </h1>
      <h3 className="mt-2 text-lg font-medium text-blue-600">{peran}</h3>
      <p className="max-w-lg mx-auto mt-4 text-gray-600 leading-relaxed">
        {deskripsi}
      </p>
    </section>
  );
}