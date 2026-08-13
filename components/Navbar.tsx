'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a3a6b] shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🚐</span>
          <div>
            <span className="text-white font-black text-xl tracking-wide">GAYE</span>
            <span className="text-[#d4a017] font-black text-xl tracking-wide"> LAVAGE</span>
          </div>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-white hover:text-[#d4a017] font-medium transition-colors">Accueil</Link>
          <Link href="/tarifs" className="text-white hover:text-[#d4a017] font-medium transition-colors">Tarifs</Link>
          <Link href="/#galerie" className="text-white hover:text-[#d4a017] font-medium transition-colors">Galerie</Link>
          <Link href="/#contact" className="text-white hover:text-[#d4a017] font-medium transition-colors">Contact</Link>
          <Link href="/reservation" className="btn-primary text-sm">
            Réserver maintenant
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0d1b2e] px-4 pb-4 flex flex-col gap-3">
          <Link href="/" className="text-white py-2 border-b border-white/10" onClick={() => setOpen(false)}>Accueil</Link>
          <Link href="/tarifs" className="text-white py-2 border-b border-white/10" onClick={() => setOpen(false)}>Tarifs</Link>
          <Link href="/#galerie" className="text-white py-2 border-b border-white/10" onClick={() => setOpen(false)}>Galerie</Link>
          <Link href="/#contact" className="text-white py-2 border-b border-white/10" onClick={() => setOpen(false)}>Contact</Link>
          <Link href="/reservation" className="btn-primary text-center mt-2" onClick={() => setOpen(false)}>
            Réserver maintenant
          </Link>
        </div>
      )}
    </nav>
  )
}
