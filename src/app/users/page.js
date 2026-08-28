"use client";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API_URL = "https://api.itdev.cmtc.ac.th/users";

export default function UsersPage() {
  const router = useRouter();

  // 1. ประกาศ State ให้ครบถ้วน
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
const [isAuth, setIsAuth] = useState(false);  //กำหนด state เช็ค login
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    setIsAuth(true);
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setIsError(true);
      await Swal.fire({ icon: "warning", title: "ไม่สามารถโหลดข้อมูลได้" });
    } finally {
      setIsLoading(false);
    }
  };

  // 2. เพิ่มฟังก์ชันจัดการการลบสมาชิก
  const handleDelete = async (userId) => {
    const result = await Swal.fire({
      title: "ยืนยันการลบ?",
      text: "คุณต้องการลบข้อมูลสมาชิกนี้ใช่หรือไม่",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "ลบ",
      cancelButtonText: "ยกเลิก",
    });

    if (result.isConfirmed) {
      try {
        const response = await fetch(`${API_URL}/${userId}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Delete failed");

        setUsers((prev) => prev.filter((user) => user.id !== userId));
        Swal.fire({
          icon: "success",
          title: "ลบข้อมูลสำเร็จ",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (error) {
        Swal.fire({ icon: "error", title: "เกิดข้อผิดพลาดในการลบข้อมูล" });
      }
    }
  };

  if (isLoading)
    return (
      <div className="p-6 text-center text-gray-500">กำลังโหลดข้อมูล...</div>
    );
  if (isError)
    return (
      <div className="p-6 text-center text-red-500">
        เกิดข้อผิดพลาดในการโหลดข้อมูล
      </div>
    );
  if (users.length === 0)
    return (
      <div className="p-6 text-center text-gray-500">
        ยังไม่มีข้อมูลสมาชิกในระบบ
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">รายชื่อสมาชิก</h1>
        <Link
          href="/users/create"
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
        >
          + เพิ่มสมาชิก
        </Link>
      </div>

      {/* Responsive: ตารางแสดงเฉพาะจอ Desktop (md ขึ้นไป) */}
      <div className="hidden md:block overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-left">
              <th className="p-3 border-b text-center w-16">ลำดับ</th>
              <th className="p-3 border-b">ชื่อ</th>
              <th className="p-3 border-b">นามสกุล</th>
              <th className="p-3 border-b">Username</th>
              <th className="p-3 border-b text-center w-48">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className="hover:bg-gray-50 border-b">
                <td className="p-3 text-center">{index + 1}</td>
                <td className="p-3">{user.firstname}</td>
                <td className="p-3">{user.lastname}</td>
                <td className="p-3">{user.username}</td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => router.push(`/users/edit/${user.id}`)}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 rounded text-sm text-gray-800 transition"
                  >
                    แก้ไข
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Responsive: การ์ดแสดงเฉพาะจอมือถือ (ซ่อนบน md ขึ้นไป) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {users.map((user, index) => (
          <div
            key={user.id}
            className="bg-white p-4 rounded-lg shadow border border-gray-100"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded text-gray-600">
                #{index + 1}
              </span>
              <span className="text-xs text-gray-400">ID: {user.id}</span>
            </div>
            <div className="space-y-1 mb-4">
              <p className="font-semibold text-gray-900">
                {user.firstname} {user.lastname}
              </p>
              <p className="text-sm text-gray-500">@{user.username}</p>
            </div>
            <div className="flex space-x-2 pt-2 border-t">
              <button
                onClick={() => router.push(`/users/edit/${user.id}`)}
                className="flex-1 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-gray-800 rounded text-sm font-medium transition"
              >
                แก้ไข
              </button>
              <button
                onClick={() => handleDelete(user.id)}
                className="flex-1 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-medium transition"
              >
                ลบ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
