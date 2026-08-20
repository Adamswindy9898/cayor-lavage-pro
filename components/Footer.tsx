import Link from 'next/link'
import Image from 'next/image'
import { ButtonLink } from '@/components/ui/button-link'

export default function Footer() {
  return (
    <footer className="bg-[#050503] border-t border-[rgba(212,160,23,0.1)] pt-16 pb-6">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[rgba(212,160,23,0.08)]">

          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-2">
              <Image src="/logo.png" alt="CLP" width={56} height={56} className="rounded-xl" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#d4a017] font-black text-xl">CLP</span>
                  <span className="text-white font-black text-xl">· Cayor Lavage Pro</span>
                </div>
                <div className="text-[#6b7280] text-[10px] tracking-[0.15em] uppercase">Lavage · Nettoyage · Detailing</div>
              </div>
            </div>
            <p className="text-[#fbbf24] italic text-sm mb-4">"Votre voiture, notre priorité."</p>
            <p className="text-[#6b7280] text-sm leading-relaxed mb-6 max-w-xs">
              Service premium de lavage automobile à domicile à Thiès et environs.
            </p>

            {/* Réseaux sociaux */}
            <div className="flex gap-3 mb-4">
              <a href="https://wa.me/221773900761" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#25d366]/15 border border-[#25d366]/30 flex items-center justify-center text-[#25d366] hover:bg-[#25d366]/25 transition-all text-base">
                📱
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#1877f2]/15 border border-[#1877f2]/30 flex items-center justify-center text-[#1877f2] hover:bg-[#1877f2]/25 transition-all font-black text-sm">
                f
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#e1306c]/15 border border-[#e1306c]/30 flex items-center justify-center text-[#e1306c] hover:bg-[#e1306c]/25 transition-all text-base">
                📸
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/15 transition-all text-sm font-black">
                TT
              </a>
            </div>

            <ButtonLink href="https://wa.me/221773900761" variant="green" size="sm" external>
              📱 WhatsApp CLP
            </ButtonLink>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-[#d4a017] uppercase tracking-[0.15em] mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { href: '/',             label: 'Accueil' },
                { href: '/tarifs',       label: 'Nos Tarifs' },
                { href: '/reservation',  label: 'Réserver' },
                { href: '/#galerie',     label: 'Réalisations' },
                { href: '/blog',         label: 'Blog' },
                { href: '/parrainage',   label: '🎁 Parrainage' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[#6b7280] hover:text-[#fbbf24] transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact">
            <h4 className="text-[10px] font-bold text-[#d4a017] uppercase tracking-[0.15em] mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[#6b7280]">
                <span>📍</span> Thiès & Environs, Sénégal
              </li>
              <li>
                <a href="tel:+221773900761" className="flex items-start gap-2 text-sm text-[#6b7280] hover:text-[#fbbf24] transition-colors">
                  <span>📞</span> 77 390 07 61
                </a>
              </li>
              <li>
                <a href="https://wa.me/221773900761" target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-[#6b7280] hover:text-[#fbbf24] transition-colors">
                  <span>📱</span> WhatsApp : 77 390 07 61
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#6b7280]">
                <span>🕐</span> Lun–Sam · 8h00 – 19h00
              </li>
            </ul>

            {/* Partager le site */}
            <div className="mt-6 pt-4 border-t border-[rgba(212,160,23,0.08)]">
              <p className="text-[#6b7280] text-xs mb-3">Partager CLP :</p>
              <a href="https://wa.me/?text=Découvrez%20CLP%20Cayor%20Lavage%20Pro%20-%20Lavage%20auto%20à%20domicile%20à%20Thiès%20!%20Réservez%20en%20ligne%20:"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#25d366]/15 border border-[#25d366]/25 text-[#25d366] hover:bg-[#25d366]/25 transition-all">
                📤 Partager sur WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#374151]">© 2026 CLP · Cayor Lavage Pro — Tous droits réservés.</p>
          <p className="text-xs text-[#374151]">Thiès, Sénégal · <span className="text-[#d4a017]">La qualité à domicile, le résultat professionnel.</span></p>
        </div>
      </div>
    </footer>
  )
}
