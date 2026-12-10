export default function KartuProyek({ judul, teknologi, deskripsi }) {
  return (
    <div className="border border-gray-200 rounded-xl p-5 flex-1 min-w-[250px] shadow-sm hover:shadow-md transition bg-white">
      <h4 className="text-lg font-semibold text-gray-900">{judul}</h4>
      <span className="inline-block mt-1 text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
        {teknologi}
      </span>
      <p className="mt-3 text-sm text-gray-600 leading-relaxed">{deskripsi}</p>
    </div>
  );
}