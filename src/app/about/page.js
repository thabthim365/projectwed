import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-24 min-h-screen">
      <SectionTitle
        label="ABOUT US"
        title="เกี่ยวกับ ITDEV"
        text="พื้นที่สำหรับนำเสนอแนวคิด เทคโนโลยี และงานพัฒนาเว็บไซต์ที่ทันสมัย"
      />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-800 bg-[#10131a] p-9">
          <h3 className="text-2xl font-bold mb-4">เราเป็นใคร?</h3>
          <p className="text-slate-400 leading-8">
            ITDEV คือเว็บไซต์ตัวอย่างสำหรับงานพัฒนาเว็บ
            โดยออกแบบให้มีโครงสร้างชัดเจน ใช้งานง่าย
            และสามารถต่อยอดเป็นระบบจริงได้
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-violet-950/60 to-[#10131a] p-9">
          <h3 className="text-2xl font-bold mb-4">เป้าหมายของเรา</h3>
          <p className="text-slate-400 leading-8">
            ทำให้การสร้างเว็บไซต์เป็นเรื่องง่าย พร้อมประสบการณ์ที่ดีบนทุกหน้าจอ
            และมีโครงสร้างที่นักพัฒนาสามารถดูแลต่อได้
          </p>
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-5 mt-6">
        {[
          ["10+", "องค์ประกอบพร้อมใช้"],
          ["100%", "Responsive"],
          ["24/7", "พร้อมต่อยอด"],
        ].map(([n, t]) => (
          <div
            key={t}
            className="text-center rounded-2xl border border-slate-800 bg-[#10131a] p-7"
          >
            <div className="text-3xl font-extrabold text-violet-400">{n}</div>
            <div className="text-slate-400 text-sm mt-2">{t}</div>
          </div>
        ))}
      </div>
    </main>
  );
}