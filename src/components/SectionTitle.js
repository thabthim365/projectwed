export default function SectionTitle({ label, title, text }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <div className="text-xs tracking-[.25em] text-violet-400 font-bold">{label}</div>
      <h2 className="text-4xl md:text-5xl font-extrabold mt-3 leading-tight">{title}</h2>
      {text && <p className="text-slate-400 mt-4">{text}</p>}
    </div>
  );
}