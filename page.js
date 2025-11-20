"use client";
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full text-white">
      {/* 1-р хэсэг */}
      <section
        className="h-screen bg-cover bg-center flex flex-col items-center justify-center space-y-10 text-center"
        style={{ backgroundImage: "url('backround/copy.jpg')" }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-wider">
          МЭДЭЭ МЭДЭЭЛЭЛ?
        </h1>
        <Link
          href="/news"
          className="bg-gradient-to-r from-violet-500 to-purple-400 px-10 py-4 rounded-full font-semibold shadow-md hover:opacity-90 transition"
        >
          ҮРГЭЖЛЭЛ →
        </Link>
      </section>

      {/* 2-р хэсэг */}
      <section
        className="h-screen bg-cover bg-center flex flex-col items-center justify-center space-y-8 text-center"
        style={{ backgroundImage: "url('backround/uuu.jpg')" }}
      >
        <h2 className=" text-3xl md:text-5xl italic text-gray-900 font-semibold">
          СЭТГЭЛЗҮЙН ЗӨВЛӨГӨӨ
        </h2>
        <p className=" text-sm text-gray-900 tracking-widest uppercase">
          SOYO MEDICAL TECT
        </p>
        <Link
          href="/test"
          className="bg-gradient-to-r from-violet-500 to-purple-400 px-10 py-4 rounded-full font-semibold shadow-md hover:opacity-90 transition"
        >
          ЗӨВЛӨГӨӨ АВАХ
        </Link>
      </section>
    </main>
  );
}
