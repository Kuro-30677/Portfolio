import Link from "next/link";
import { usePortfolioStore } from "../store/portfolioStore";
import { useState } from "react";

export default function PortfolioTable() {
  const portfolios = usePortfolioStore((state) => state.portfolios);
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = [...portfolios].sort((a, b) => {
    const cmp = a.firstName.localeCompare(b.firstName, 'th');
    return sortAsc ? cmp : -cmp;
  });

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-4 text-primary">รายชื่อนักเรียน</h2>
      <table className="min-w-full border-2 border-accent bg-white rounded-lg overflow-hidden shadow">
        <thead>
          <tr className="bg-accent text-primary">
            <th className="border px-4 py-2 cursor-pointer select-none" onClick={() => setSortAsc((v) => !v)}>
              ชื่อ
              <span className="ml-2 text-xs align-middle">
                {sortAsc ? '▲' : '▼'}
              </span>
            </th>
            <th className="border px-4 py-2">นามสกุล</th>
            <th className="border px-4 py-2">GPA</th>
            <th className="border px-4 py-2">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center py-4 text-primary">ไม่มีข้อมูล</td>
            </tr>
          ) : (
            sorted.map((p) => (
              <tr key={p.id} className="hover:bg-blue-50 transition">
                <td className="border px-4 py-2">{p.firstName}</td>
                <td className="border px-4 py-2">{p.lastName}</td>
                <td className="border px-4 py-2 font-bold text-primary">{p.gpa}</td>
                <td className="border px-4 py-2">
                  <Link href={`/portfolio/${p.id}`} className="text-accent underline font-semibold hover:text-yellow-600">ดูรายละเอียด</Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
