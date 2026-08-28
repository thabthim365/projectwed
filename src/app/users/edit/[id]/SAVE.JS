"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";

const API_URL = "https://api.itdev.cmtc.ac.th/users";

export default function FormEdit() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [deletingId, setDeletingId] = useState(null); //กำหนดค่า state ไว้ด้านบน
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ตรวจสอบรหัสผ่าน
    if (formData.password !== formData.confirmPassword) {
      await swal.fire({
        icon: "warning",
        title: "รหัสผ่านไม่ตรงกัน",
        text: "กรุณาตรวจสอบรหัสผ่านและยืนยันรหัสผ่านอีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#c23687",
      });

      return;
    }

    // แสดงข้อมูลใน Console
    console.log("Form Data:", formData);

    try {
      // แสดง Loading
      swal.fire({
        title: "กำลังสมัครสมาชิก...",
        text: "กรุณารอสักครู่",
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
          swal.showLoading();
        },
      });

      // ส่งข้อมูลไป MockAPI
      const res = await fetch(
        "https://6a7e72a83183f5fd884a1877.mockapi.io/api/oil",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        },
      );

      // แปลง response เป็น JSON
      const result = await res.json();

      console.log("API Response:", result);

      // ปิด Loading
      swal.close();

      // สมัครสำเร็จ
      if (res.ok) {
        await swal.fire({
          icon: "success",
          title: "สมัครสมาชิกสำเร็จ!",
          text: `บันทึกข้อมูลเรียบร้อยแล้ว (status: ${res.status})`,
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#c23687",
        });

        // ล้างข้อมูลในฟอร์ม
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
      }

      // Bad Request
      else if (res.status === 400) {
        await swal.fire({
          icon: "warning",
          title: `ข้อมูลไม่ถูกต้อง`,
          text:
            result.message || "กรุณาตรวจสอบข้อมูลที่กรอก แล้วลองใหม่อีกครั้ง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#bb287e",
        });
      }

      // Server Error
      else if (res.status === 500) {
        await swal.fire({
          icon: "error",
          title: "เซิร์ฟเวอร์มีปัญหา",
          text:
            result.message ||
            "เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้ง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#f15b9a",
        });
      }

      // Status อื่น ๆ
      else {
        await swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาด",
          text: `ไม่สามารถบันทึกข้อมูลได้ (status: ${res.status})`,
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#f15b9a",
        });
      }
    } catch (error) {
      console.error("Fetch Error:", error);

      // ปิด Loading
      swal.close();

      // กรณีเชื่อมต่อ API ไม่ได้
      await swal.fire({
        icon: "error",
        title: "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้",
        text: "กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#f159a0",
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-sky-100 to-blue-200 px-4 py-12 font-sans sm:px-6 lg:px-8">
      <main className="w-full max-w-md rounded-3xl border border-white/70 bg-white/90 p-8 shadow-2xl backdrop-blur-sm">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-sky-500 text-2xl text-white shadow-lg"></div>

          <h1 className="text-3xl font-bold tracking-tight text-pink-600">
            แก้ไขข้อมูลสมาชิก #{id}
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            กรอกข้อมูลด้านล่างเพื่อสร้างบัญชีใหม่ของคุณ
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* ชื่อ-นามสกุล */}
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              ชื่อ-นามสกุล
            </label>

            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="block w-full rounded-xl border border-pink-200 bg-pink-50/60 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-pink-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-200"
              placeholder="สมชาย ใจดี"
            />
          </div>

          {/* อีเมล */}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              อีเมล
            </label>

            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="block w-full rounded-xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
              placeholder="somchai@example.com"
            />
          </div>

          {/* รหัสผ่าน */}
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              รหัสผ่าน
            </label>

            <input
              type="password"
              id="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="block w-full rounded-xl border border-pink-200 bg-pink-50/60 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-pink-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-200"
              placeholder="••••••••"
            />
          </div>

          {/* ยืนยันรหัสผ่าน */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              ยืนยันรหัสผ่าน
            </label>

            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="block w-full rounded-xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
              placeholder="••••••••"
            />
          </div>

          {/* ปุ่ม Submit */}
          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-pink-500 to-sky-500 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition-all hover:-translate-y-0.5 hover:from-pink-600 hover:to-sky-600 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2"
          >
            สร้างบัญชี
          </button>
        </form>

        {/* Login */}
        <p className="mt-6 text-center text-sm text-slate-600">
          มีบัญชีอยู่แล้ว?{" "}
          <a
            href="/login"
            className="font-semibold text-pink-500 underline underline-offset-4 transition hover:text-sky-600"
          >
            เข้าสู่ระบบ
          </a>
        </p>
      </main>
    </div>
  );
}
