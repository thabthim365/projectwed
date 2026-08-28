"use client";
import Link from "next/link";

import { useState, useEffect } from "react"
export default function Navbar() {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token);
  }, []);

  return (
   <nav className="bg-gradient-to-r from-pink-500 to-sky-400"> 
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="text-xl font-bold">
            ITDEV
          </Link>

          {/* Menu */}
          <div className="flex gap-6">
            <Link
              href="/"
              className="hover:text-yellow-300 transition"
            >
              หน้าแรก
            </Link>

            <Link
              href="/about"
              className="hover:text-yellow-300 transition"
            >
              เกี่ยวกับ
            </Link>

            <Link
              href="/service"
              className="hover:text-yellow-300 transition"
            >
              บริการของเรา
            </Link>

            <Link
              href="/contact"
              className="hover:text-yellow-300 transition"
            >
              ติดต่อเรา
            </Link>

                        <Link
              href="/register"
              className="hover:text-yellow-300 transition"
            >
              สมัครสมาชิก
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
}