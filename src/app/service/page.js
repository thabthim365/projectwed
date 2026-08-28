import Link from "next/link";
import SectionTitle from "@/components/navbar";

const services = [
  [
    "เว็บไซต์องค์กร",
    "เว็บไซต์บริษัท หน่วยงาน และธุรกิจ พร้อมหน้าแนะนำองค์กรและบริการ",
  ],
  ["Web Application", "ระบบเว็บสำหรับจัดการข้อมูล สมาชิก ฟอร์ม และงานภายใน"],
  ["UI / UX Design", "ออกแบบหน้าตาเว็บไซต์ให้ใช้งานง่ายและสอดคล้องกับแบรนด์"],
  ["Responsive Website", "ปรับหน้าเว็บให้เหมาะกับมือถือ แท็บเล็ต และเดสก์ท็อป"],
  ["Landing Page", "หน้าเว็บสำหรับประชาสัมพันธ์สินค้า บริการ หรือโครงการ"],
  ["ดูแลและต่อยอด", "ปรับปรุงระบบ เพิ่มฟังก์ชัน และแก้ไขเว็บไซต์เดิม"],
];

export default function ServicePage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-24 min-h-screen">
      <SectionTitle
        label="SERVICES"
        title="บริการของเรา"
        text="เลือกโซลูชันที่เหมาะกับเว็บไซต์และโปรเจกต์ของคุณ"
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map(([title, text], i) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-800 bg-[#10131a] p-7 hover:border-violet-500/60 hover:-translate-y-1 transition"
          >
            <div className="text-violet-400 text-sm font-bold mb-4">
              0{i + 1}
            </div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-slate-400 text-sm mt-3 leading-7">{text}</p>
            <Link
              href="/contact"
              className="inline-block mt-6 text-sm text-white hover:text-violet-300"
            >
              สอบถามบริการ →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
