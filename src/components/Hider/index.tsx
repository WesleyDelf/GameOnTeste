"use client";
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full bg-[#141422] border-b border-[#2a2a3d] px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-white">
          TorneiosGG
        </Link>

        {/* Links */}
        <div className="flex space-x-6 text-gray-300">
          <Link href="/CriarTorneio" className="hover:text-white transition">Home</Link>
          <Link href="/torneios" className="hover:text-white transition">Torneios</Link>
          <Link href="/criar" className="hover:text-white transition">Criar Torneio</Link>
          <Link href="/perfil" className="hover:text-white transition">Perfil</Link>
        </div>
      </div>
    </nav>
  );
}