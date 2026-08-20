'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ButtonLink } from '@/components/ui/button-link'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#080808]/92 backdrop-blur-xl border-b border-[rgba(212,160,23,0.15)] shadow-[0_4px_32px_rgba(0,0,0,0.5)]' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">

        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src="/logo.png"
            alt="CLP Cayor Lavage Pro"
            width={44}
            height={44}
            className="rounded-lg group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col leading-none">
            <div className="flex items-center gap-1.5">
              <span className="text-[#d4a017] font-black text-base tracking-tight">CLP</span>
              <span className="text-white font-black text-base tracking-tight hidden sm:inline">· Cayor Lavage Pro</span>
            </div>
            <span className="text-[#6b7280] text-[9px] font-medium tracking-[0.15em] uppercase">Thiès & Environs</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {[
            { href: '/',          label: 'Accueil' },
            { href: '/services',  label: 'Services' },
            { href: '/tarifs',    label: 'Tarifs' },
            { href: '/#galerie',  label: 'Réalisations' },
            { href: '/#contact',  label: 'Contact' },
          ].map(({ href, label }) => (
            <Link key={href} href={href}
              className="text-sm font-medium text-[#9ca3af] hover:text-white transition-colors relative group">
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#fcd34d] to-[#d4a017] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <ButtonLink href="/reservation" size="sm">Réserver maintenant</ButtonLink>
        </div>

        <button className="md:hidden text-[#d4a017] text-xl" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0a0805]/95 backdrop-blur-xl border-t border-[rgba(212,160,23,0.1)] px-4 pb-5 flex flex-col gap-1">
          {[
            { href: '/',          label: 'Accueil' },
            { href: '/services',  label: 'Services' },
            { href: '/tarifs',    label: 'Tarifs' },
            { href: '/#galerie',  label: 'Réalisations' },
            { href: '/#contact',  label: 'Contact' },
          ].map(({ href, label }) => (
            <Link key={href} href={href}
              className="text-[#9ca3af] hover:text-white py-3 border-b border-[rgba(212,160,23,0.08)] text-sm font-medium"
              onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <ButtonLink href="/reservation" className="mt-3 w-full justify-center" onClick={() => setOpen(false)}>
            Réserver maintenant
          </ButtonLink>
        </div>
      )}
    </nav>
  )
}
