import PortfolioTable from "../components/PortfolioTable";
import Link from "next/link";

export default function TeacherPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-primary">สำหรับอาจารย์: รายชื่อนักเรียน</h1>
      <div className="flex justify-end max-w-4xl mx-auto mb-4">
        <Link href="/" className="bg-primary text-white font-bold px-4 py-2 rounded shadow hover:bg-blue-700 transition">กลับหน้าหลัก</Link>
      </div>
      <PortfolioTable />
    </div>
  );
}
