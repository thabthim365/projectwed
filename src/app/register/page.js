"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";

export default function FormRegister() {
  const [form, setForm] = useState({
    txt_firstname: "",
    txt_lastname: "",
    txt_username: "",
    txt_password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // ยิง request แบบ POST ไปยัง API เพื่อสร้างข้อมูล user ใหม่
      const response = await fetch("https://api.itdev.cmtc.ac.th/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstname: form.txt_firstname,
          lastname: form.txt_lastname,
          username: form.txt_username,
          password: form.txt_password,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        // กรณีบันทึกข้อมูลสำเร็จ
        await Swal.fire({
          icon: "success",
          title: `บันทึกสำเร็จ (status: ${response.status})`,
          text: "เพิ่มข้อมูลผู้ใช้เรียบร้อยแล้ว",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#ec4899",
        });

        // ล้างค่าฟอร์มหลังจากส่งข้อมูลสำเร็จ
        setForm({
          txt_firstname: "",
          txt_lastname: "",
          txt_username: "",
          txt_password: "",
        });
      } else if (response.status === 400) {
        await Swal.fire({
          icon: "warning",
          title: `ข้อมูลไม่ถูกต้อง (status: ${response.status})`,
          text: result.message || "เกิดข้อผิดพลาด",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fecc00",
        });
      } else if (response.status >= 500) {
        await Swal.fire({
          icon: "error",
          title: `เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ (status: ${response.status})`,
          text: result.message || "เกิดข้อผิดพลาด",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fe0505",
        });
      } else {
        await Swal.fire({
          icon: "error",
          title: `เกิดข้อผิดพลาด (status: ${response.status})`,
          text: result.message || "ไม่สามารถดำเนินการได้",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fe0505",
        });
      }
    } catch (error) {
      await Swal.fire({
        icon: "warning",
        title: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
        text: "กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#fc006dcc",
      });
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 min-h-screen flex items-center justify-center">
      <div className="w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-pink-100 overflow-hidden">
        {/* Header - พื้นหลังไล่เฉดสีฟ้าไปชมพู */}
        <div className="bg-gradient-to-r from-sky-400 to-pink-400 px-6 py-5 text-center">
          <h1 className="text-2xl font-bold text-white drop-shadow-sm">
            ฟอร์มสมัครสมาชิก
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sky-900 font-medium mb-1">
              ชื่อ <span className="text-pink-500 font-normal">{form.txt_firstname}</span>
            </label>
            <input
              type="text"
              name="txt_firstname"
              value={form.txt_firstname}
              onChange={handleChange}
              className="w-full border border-sky-200 rounded-lg px-4 py-2.5 text-gray-700 bg-sky-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition"
              placeholder="กรอกชื่อของคุณ"
            />
          </div>

          <div>
            <label className="block text-sky-900 font-medium mb-1">
              นามสกุล <span className="text-pink-500 font-normal">{form.txt_lastname}</span>
            </label>
            <input
              type="text"
              name="txt_lastname"
              value={form.txt_lastname}
              onChange={handleChange}
              className="w-full border border-sky-200 rounded-lg px-4 py-2.5 text-gray-700 bg-sky-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition"
              placeholder="กรอกนามสกุลของคุณ"
            />
          </div>

          <div>
            <label className="block text-sky-900 font-medium mb-1">
              ชื่อผู้ใช้ <span className="text-pink-500 font-normal">{form.txt_username}</span>
            </label>
            <input
              type="text"
              name="txt_username"
              value={form.txt_username}
              onChange={handleChange}
              className="w-full border border-sky-200 rounded-lg px-4 py-2.5 text-gray-700 bg-sky-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition"
              placeholder="ตั้งชื่อผู้ใช้"
            />
          </div>

          <div>
            <label className="block text-sky-900 font-medium mb-1">
              รหัสผ่าน <span className="text-pink-500 font-normal">{form.txt_password}</span>
            </label>
            <input
              type="password"
              name="txt_password"
              value={form.txt_password}
              onChange={handleChange}
              className="w-full border border-sky-200 rounded-lg px-4 py-2.5 text-gray-700 bg-sky-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition"
              placeholder="ตั้งรหัสผ่าน"
            />
          </div>

          {/* ปุ่มกด - ไล่สีชมพูไปฟ้า พร้อม เอฟเฟกต์ Hover */}
          <button
            type="submit"
            className="w-full py-3 mt-2 bg-gradient-to-r from-pink-500 to-sky-400 hover:from-pink-600 hover:to-sky-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform active:scale-[0.98] transition-all duration-200"
          >
            บันทึกข้อมูล
          </button>
        </form>
      </div>
    </div>
  );
}