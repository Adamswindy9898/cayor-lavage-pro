import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#0d1b2e] text-white pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🚐</span>
              <div>
                <span className="text-white font-black text-2xl">GAYE</span>
                <span className="text-[#d4a017] font-black text-2xl"> LAVAGE</span>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Lavage auto mobile à domicile. Nous venons chez vous avec tout le matériel professionnel pour rendre votre voiture comme neuve — à Thiès et Dakar.
            </p>
            <div className="flex gap-3">
              <a href="https://wa.me/221783290324" target="_blank" rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                📱 WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[#d4a017] font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">Accueil</Link></li>
              <li><Link href="/tarifs" className="hover:text-white transition-colors">Nos Tarifs</Link></li>
              <li><Link href="/reservation" className="hover:text-white transition-colors">Réserver</Link></li>
              <li><Link href="/#galerie" className="hover:text-white transition-colors">Galerie</Link></li>
              <li><Link href="/#temoignages" className="hover:text-white transition-colors">Avis clients</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h4 className="text-[#d4a017] font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>Thiès & Dakar, Sénégal</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+221783290324" className="hover:text-white transition-colors">
                  +221 78 329 03 24
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+221774845384" className="hover:text-white transition-colors">
                  +221 77 484 53 84
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>🕐</span>
                <span>Lun–Sam : 8h00 – 19h00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-gray-500 text-sm">
          © 2026 GAYE LAVAGE — Tous droits réservés. Thiès & Dakar, Sénégal.
        </div>
      </div>
    </footer>
  )
}
