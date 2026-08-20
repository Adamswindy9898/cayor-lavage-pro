import { ButtonLink } from '@/components/ui/button-link'

const servicesAuto = [
  {
    icon: '🚿',
    titre: 'Express',
    prix: '3 000 FCFA',
    duree: '30 min',
    photo: '/service-express.jpg',
    desc: 'Prélavage haute pression, shampoing carrosserie, rinçage, séchage microfibre, brillance jantes.',
    inclus: ['Carrosserie', 'Vitres extérieures', 'Jantes & pneus', 'Séchage microfibre'],
  },
  {
    icon: '🧹',
    titre: 'Intérieur + Extérieur',
    prix: '7 000 FCFA',
    duree: '1h',
    photo: '/service-interieur.jpg',
    populaire: true,
    desc: 'Aspiration intégrale, nettoyage plastiques et cuir, vitres intérieures, tableau de bord, sièges.',
    inclus: ['Tout le Express', 'Aspirateur complet', 'Sièges & tapis', 'Tableau de bord'],
  },
  {
    icon: '✨',
    titre: 'Complet',
    prix: '10 000 FCFA',
    duree: '1h30',
    photo: '/service-complet.jpg',
    desc: 'Formule intégrale : extérieur + intérieur + finition brillance professionnelle.',
    inclus: ['Tout Int. + Ext.', 'Finition brillance', 'Désodorisant', 'Photo avant/après'],
  },
  {
    icon: '💎',
    titre: 'Premium Detailing',
    prix: '15 000 FCFA',
    duree: '3h',
    photo: '/service-premium.jpg',
    desc: 'Nettoyage en profondeur + protection longue durée. Résultat showroom garanti.',
    inclus: ['Tout le Complet', 'Polish carrosserie', 'Cire protection', 'Photos pro'],
  },
]

const autresServices = [
  {
    icon: '🧹',
    titre: 'Lavage de Moquettes',
    prix: '500 – 1 000 FCFA/m²',
    photo: '/service-moquette.webp',
    desc: 'Nettoyage en profondeur de vos moquettes à domicile avec nos machines professionnelles. Résultat impeccable garanti.',
    inclus: [
      'Moquette salon & chambres',
      'Tapis orientaux',
      'Bureau & salle de réunion',
      'Hôtel & résidence',
      'Séchage rapide',
    ],
    cta: 'Demander un devis',
  },
  {
    icon: '🏠',
    titre: 'Maisons Neuves',
    prix: 'Sur devis',
    photo: '/service-maison.webp',
    desc: 'Nettoyage complet après construction, avant emménagement. On élimine toute la poussière de chantier.',
    inclus: [
      'Villa & appartement neuf',
      'Bureau après chantier',
      'Sols, murs & plafonds',
      'Vitres & sanitaires',
      'Prêt à habiter',
    ],
    cta: 'Demander un devis',
  },
]

export default function Services() {
  return (
    <div className="bg-[#080808] min-h-screen">

      {/* Header */}
      <section className="bg-[#0a0805] border-b border-[rgba(212,160,23,0.12)] py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="orb absolute top-0 right-0 w-[400px] h-[400px] bg-[#d4a017]/8 blur-[80px]" />
        </div>
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <span className="section-label">Tous nos services</span>
          <h1 className="text-4xl font-black text-white mb-3">
            Auto · Moquette · <span className="gradient-text">Maison neuve</span>
          </h1>
          <p className="text-[#9ca3af] text-lg mb-6">
            CLP intervient à domicile pour votre voiture, vos moquettes et vos maisons neuves — à Thiès et environs.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <ButtonLink href="/reservation" size="lg">Réserver maintenant →</ButtonLink>
            <ButtonLink href="https://wa.me/221773900761" variant="green" size="lg" external>📱 77 390 07 61</ButtonLink>
          </div>
        </div>
      </section>

      {/* ── Lavage Auto ── */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-3xl">🚗</span>
            <div>
              <h2 className="text-2xl font-black text-white">Lavage Automobile</h2>
              <p className="text-[#9ca3af] text-sm">4 formules — dès 3 000 FCFA</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicesAuto.map((s, i) => (
              <div key={i} className={`flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg transition-all hover:-translate-y-2 hover:shadow-xl border ${s.populaire ? 'border-[#d4a017] shadow-[0_0_20px_rgba(212,160,23,0.2)]' : 'border-gray-100'}`}>
                <div className="relative h-44 overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center bg-[#0a1520]"
                    style={{ backgroundImage: `url('${s.photo}')` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    🕐 {s.duree}
                  </div>
                  {s.populaire && (
                    <div className="absolute top-3 left-3 bg-[#d4a017] text-[#080808] text-[10px] font-black px-2 py-1 rounded-full uppercase">
                      ⭐ Populaire
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-black text-gray-900 text-lg mb-1">{s.titre}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-3 flex-1">{s.desc}</p>
                  <div className="space-y-1 mb-4">
                    {s.inclus.map(item => (
                      <div key={item} className="flex items-center gap-1.5 text-xs text-gray-600">
                        <span className="text-[#d4a017]">✓</span>{item}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#d4a017] font-black text-xl">{s.prix}</span>
                    <ButtonLink href={`/reservation?formule=${encodeURIComponent(s.titre)}`} size="sm">
                      Réserver
                    </ButtonLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-[rgba(212,160,23,0.06)] border border-[rgba(212,160,23,0.2)] rounded-xl p-4 text-center">
            <span className="text-[#fbbf24] font-bold text-sm">🚙 SUV / 4x4 :</span>
            <span className="text-[#9ca3af] text-sm ml-2">Supplément +1 000 à 2 000 FCFA</span>
          </div>
        </div>
      </section>

      {/* ── Autres services ── */}
      <section className="py-16 bg-[#0a0805]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-3xl">🏠</span>
            <div>
              <h2 className="text-2xl font-black text-white">Nettoyage à Domicile</h2>
              <p className="text-[#9ca3af] text-sm">Moquettes & maisons neuves — devis gratuit</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {autresServices.map((s, i) => (
              <div key={i} className="glass-card overflow-hidden">
                {/* Photo */}
                <div className="h-48 bg-cover bg-center relative"
                  style={{ backgroundImage: `url('${s.photo}')` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white font-black text-xl">{s.titre}</div>
                  <div className="absolute top-3 right-3 gradient-text font-black text-lg bg-[#080808]/80 px-3 py-1 rounded-xl">{s.prix}</div>
                </div>
                <div className="p-6">
                  <p className="text-[#9ca3af] text-sm leading-relaxed mb-4">{s.desc}</p>
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {s.inclus.map(item => (
                      <div key={item} className="flex items-center gap-2 text-sm text-[#d1d5db]">
                        <span className="text-[#d4a017] shrink-0">✓</span>{item}
                      </div>
                    ))}
                  </div>
                  <ButtonLink href={`/reservation?formule=${encodeURIComponent(s.titre)}`} size="lg" className="w-full justify-center">
                    {s.cta} →
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black text-white mb-3">
            Un autre besoin ? <span className="gradient-text">Contactez-nous !</span>
          </h2>
          <p className="text-[#9ca3af] mb-6">On s'adapte à votre situation et on vous fait un devis gratuit.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <ButtonLink href="https://wa.me/221773900761?text=Bonjour%20CLP%2C%20je%20voudrais%20un%20devis%20!" variant="green" size="lg" external>
              📱 Devis gratuit sur WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
