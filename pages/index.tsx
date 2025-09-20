import PortfolioForm from "../components/PortfolioForm";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen py-12 px-2 bg-gradient-to-br from-accent/40 via-white to-primary/20 relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-2xl z-0"></div>
      <h1 className="text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg z-10 relative tracking-wide">Portfolio TCAS69</h1>
      <div className="flex justify-end max-w-lg mx-auto mb-8 z-10 relative">
        <Link href="/teacher" className="bg-primary text-white font-bold px-4 py-2 rounded shadow hover:bg-blue-700 transition">สำหรับอาจารย์</Link>
      </div>
      <PortfolioForm />
    </div>
  );
}
