import { ButtonLink } from '@/components/ui/button-link'

const formules = [
  {
    icon: '🚿',
    titre: 'Express',
    prix: '3 000',
    duree: '30 min',
    inclus: [
      'Lavage extérieur carrosserie',
      'Nettoyage vitres extérieures',
      'Nettoyage jantes et pneus',
      'Séchage microfibre',
    ],
    exclus: ['Aspirateur intérieur', 'Polish / Cire'],
  },
  {
    icon: '🧹',
    titre: 'Intérieur + Extérieur',
    prix: '7 000',
    duree: '1h',
    populaire: true,
    inclus: [
      'Tout le Express',
      'Aspirateur intérieur complet',
      'Nettoyage sièges et tapis',
      'Nettoyage tableau de bord',
      'Nettoyage moquette',
    ],
    exclus: ['Polish carrosserie', 'Cire protectrice'],
  },
  {
    icon: '✨',
    titre: 'Complet',
    prix: '10 000',
    duree: '1h30',
    inclus: [
      'Tout Intérieur + Extérieur',
      'Finition brillance professionnelle',
      'Désodorisant intérieur',
      'Nettoyage plastiques',
      'Photo avant/après',
    ],
    exclus: ['Protection longue durée'],
  },
  {
    icon: '💎',
    titre: 'Premium Detailing',
    prix: '15 000',
    duree: '3h',
    inclus: [
      'Tout le Complet',
      'Nettoyage en profondeur',
      'Polish carrosserie',
      'Protection longue durée',
      'Traitement cuir (si applicable)',
      'Photos pro avant/après',
    ],
    exclus: [],
  },
]

export default function Tarifs() {
  return (
    <div className="bg-[#080808] min-h-screen">

      {/* Header */}
      <section className="bg-[#0a0805] border-b border-[rgba(212,160,23,0.12)] py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="section-label">Nos tarifs</span>
          <h1 className="text-4xl font-black text-white mb-3">
            Des prix <span className="gradient-text">clairs et transparents.</span>
          </h1>
          <p className="text-[#9ca3af] text-lg">
            Choisissez la formule qui correspond à votre véhicule et votre budget.
          </p>
        </div>
      </section>

      {/* Formules */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {formules.map((f, i) => (
              <div key={i} className={`flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${
                f.populaire
                  ? 'bg-gradient-to-b from-[#1a1408] to-[#0f0d08] border-[rgba(212,160,23,0.45)] shadow-[0_0_30px_rgba(212,160,23,0.12)]'
                  : 'bg-[#0f0d08] border-[rgba(212,160,23,0.1)] hover:border-[rgba(212,160,23,0.35)]'
              }`}>
                {f.populaire && (
                  <div className="badge-popular">⭐ Le plus populaire</div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-4xl mb-3">{f.icon}</span>
                  <h3 className="text-white font-black text-xl mb-1">{f.titre}</h3>
                  <div className="mb-1">
                    <span className="gradient-text font-black text-3xl">{f.prix}</span>
                    <span className="text-[#4b5563] text-xs ml-1">FCFA</span>
                  </div>
                  <div className="text-[#4b5563] text-xs mb-5">⏱ Durée : {f.duree}</div>

                  <div className="space-y-2 flex-1">
                    {f.inclus.map((item, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm text-[#d1d5db]">
                        <span className="text-[#d4a017] shrink-0 mt-0.5">✓</span>{item}
                      </div>
                    ))}
                    {f.exclus.map((item, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm text-[#4b5563]">
                        <span className="shrink-0 mt-0.5">✗</span>{item}
                      </div>
                    ))}
                  </div>

                  <ButtonLink
                    href={`/reservation?formule=${encodeURIComponent(f.titre)}`}
                    className="mt-6 w-full justify-center"
                  >
                    Choisir →
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>

          {/* SUV supplément */}
          <div className="mt-6 bg-[rgba(212,160,23,0.06)] border border-[rgba(212,160,23,0.2)] rounded-2xl p-5 text-center">
            <span className="text-[#fbbf24] font-bold">🚙 SUV / 4x4 :</span>
            <span className="text-[#9ca3af] ml-2">
              Supplément de <span className="text-white font-bold">+1 000 à 2 000 FCFA</span> selon le modèle
            </span>
          </div>
        </div>
      </section>

      {/* Abonnement */}
      <section className="py-16 bg-[#0a0805] border-y border-[rgba(212,160,23,0.1)]">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-gradient-to-br from-[#1a1408] to-[#0a0805] border border-[rgba(212,160,23,0.3)] rounded-3xl p-10 text-center">
            <div className="text-5xl mb-4">🔁</div>
            <span className="section-label">Abonnement mensuel</span>
            <h2 className="text-2xl font-black text-white mb-2">Lavages réguliers chaque mois</h2>
            <p className="text-[#9ca3af] mb-6">Contactez-nous pour un tarif personnalisé selon vos besoins</p>
            <div className="grid grid-cols-2 gap-3 text-sm text-[#9ca3af] mb-8 max-w-xs mx-auto">
              {['Priorité planning', 'Sans engagement', 'Tarif négocié', 'Résiliation libre'].map(a => (
                <div key={a} className="flex items-center gap-2">
                  <span className="text-[#d4a017]">✓</span>{a}
                </div>
              ))}
            </div>
            <ButtonLink
              href="https://wa.me/221773900761?text=Bonjour%20CLP%2C%20je%20voudrais%20un%20abonnement%20mensuel%20!"
              size="lg" external
            >
              📱 Demander un abonnement
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black text-white mb-3">Une question sur nos tarifs ?</h2>
          <p className="text-[#9ca3af] mb-6">Contactez-nous sur WhatsApp, on répond rapidement !</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <ButtonLink href="https://wa.me/221773900761" variant="green" size="lg" external>
              📱 77 390 07 61
            </ButtonLink>
            <ButtonLink href="tel:+221773900761" variant="outline" size="lg" external>
              📞 Appeler
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
