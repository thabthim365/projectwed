"use client";

import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-24 min-h-screen">
      <SectionTitle
        label="CONTACT"
        title="ติดต่อเรา"
        text="มีคำถามหรืออยากเริ่มโปรเจกต์ใหม่ ส่งข้อความหาเราได้เลย"
      />
      <div className="grid lg:grid-cols-2 gap-7">
        <div className="rounded-3xl border border-slate-800 bg-[#10131a] p-9">
          <h3 className="text-2xl font-bold">Let's build something.</h3>
          <p className="text-slate-400 mt-3 leading-7">
            กรอกรายละเอียดทางด้านขวา แล้วทีมงานจะติดต่อกลับ
          </p>
          <div className="mt-10 space-y-5 text-sm">
            <div>
              <span className="text-violet-400">Email</span>
              <br />
              hello@itdev.example
            </div>
            <div>
              <span className="text-violet-400">Phone</span>
              <br />
              02-000-0000
            </div>
            <div>
              <span className="text-violet-400">Office</span>
              <br />
              ประเทศไทย
            </div>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="rounded-3xl border border-slate-800 bg-[#10131a] p-9 space-y-4"
        >
          <input
            required
            name="name"
            placeholder="ชื่อของคุณ"
            className="w-full rounded-xl bg-[#090b10] border border-slate-700 p-3 outline-none focus:border-violet-500"
          />
          <input
            required
            type="email"
            name="email"
            placeholder="อีเมล"
            className="w-full rounded-xl bg-[#090b10] border border-slate-700 p-3 outline-none focus:border-violet-500"
          />
          <input
            name="subject"
            placeholder="หัวข้อ"
            className="w-full rounded-xl bg-[#090b10] border border-slate-700 p-3 outline-none focus:border-violet-500"
          />
          <textarea
            required
            name="message"
            rows={6}
            placeholder="รายละเอียด..."
            className="w-full rounded-xl bg-[#090b10] border border-slate-700 p-3 outline-none focus:border-violet-500"
          />
          <button
            type="submit"
            className="bg-white text-black font-bold px-7 py-3 rounded-full hover:-translate-y-1 transition"
          >
            ส่งข้อความ →
          </button>
          {sent && (
            <p className="text-emerald-400 text-sm">
              ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อ ITDEV
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
