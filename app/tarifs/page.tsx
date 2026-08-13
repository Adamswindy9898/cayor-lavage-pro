import Link from 'next/link'

const formules = [
  {
    icon: '🚿',
    titre: 'Extérieur',
    prix: '5 000',
    duree: '45 min',
    couleur: 'border-blue-200',
    inclus: [
      'Lavage haute pression carrosserie',
      'Rinçage complet',
      'Nettoyage des jantes',
      'Séchage microfibre',
    ],
    exclus: ['Intérieur', 'Aspirateur', 'Polish / Cire'],
  },
  {
    icon: '🧹',
    titre: 'Standard',
    prix: '10 000',
    duree: '1h30',
    couleur: 'border-blue-200',
    populaire: true,
    inclus: [
      'Tout l\'Extérieur',
      'Aspirateur intérieur complet',
      'Nettoyage tableau de bord',
      'Nettoyage vitres intérieures',
      'Désodorisant',
    ],
    exclus: ['Polish carrosserie', 'Cire protectrice'],
  },
  {
    icon: '✨',
    titre: 'Premium',
    prix: '18 000',
    duree: '2h30',
    couleur: 'border-yellow-300',
    inclus: [
      'Tout le Standard',
      'Polish carrosserie',
      'Cire protectrice',
      'Nettoyage plastiques intérieurs',
      'Désodorisant premium',
      'Photo avant/après',
    ],
    exclus: ['Traitement cuir', 'Vitres traitées'],
  },
  {
    icon: '💎',
    titre: '0km / Neuf',
    prix: '45 000',
    duree: '4h',
    couleur: 'border-yellow-400',
    inclus: [
      'Tout le Premium',
      'Détailing complet',
      'Traitement cuir (si applicable)',
      'Vitres traitées anti-pluie',
      'Nettoyage moteur',
      'Photos avant/après professionnelles',
      'Certificat de lavage GAYE LAVAGE',
    ],
    exclus: [],
  },
]

export default function Tarifs() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#1a3a6b] py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl font-black text-white mb-3">
            Nos <span className="text-[#d4a017]">Tarifs</span>
          </h1>
          <p className="text-blue-200 text-lg">
            Transparence totale — choisissez la formule qui correspond à votre besoin
          </p>
        </div>
      </section>

      {/* Formules */}
      <section className="py-20 bg-[#f4f6fa]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {formules.map((f, i) => (
              <div key={i} className={`bg-white rounded-2xl overflow-hidden shadow-md border-t-4 ${f.couleur} relative flex flex-col`}>
                {f.populaire && (
                  <div className="absolute top-3 right-3 bg-[#d4a017] text-[#0d1b2e] text-xs font-black px-2 py-1 rounded-full">
                    ⭐ POPULAIRE
                  </div>
                )}
                <div className="p-6 flex-1">
                  <div className="text-4xl mb-2">{f.icon}</div>
                  <h3 className="text-xl font-black text-[#1a3a6b] mb-1">{f.titre}</h3>
                  <div className="text-3xl font-black text-[#d4a017] mb-1">
                    {f.prix} <span className="text-sm font-normal text-gray-400">FCFA</span>
                  </div>
                  <div className="text-gray-400 text-sm mb-5">⏱ Durée : {f.duree}</div>

                  <div className="space-y-2 mb-4">
                    {f.inclus.map((item, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-green-500 mt-0.5 shrink-0">✅</span>
                        {item}
                      </div>
                    ))}
                    {f.exclus.map((item, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-gray-300 mt-0.5 shrink-0">❌</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Link
                    href={`/reservation?formule=${f.titre}`}
                    className="block text-center bg-[#1a3a6b] hover:bg-[#2255a4] text-white font-bold py-3 px-4 rounded-xl transition-colors"
                  >
                    Choisir cette formule →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Abonnement */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-[#1a3a6b] rounded-3xl p-8 text-center text-white">
            <div className="text-4xl mb-4">🔁</div>
            <h2 className="text-2xl font-black mb-2">Abonnement Mensuel</h2>
            <p className="text-blue-200 mb-6">
              4 lavages Standard par mois — économisez 15 000 FCFA
            </p>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="text-gray-400 line-through text-xl">40 000 FCFA</div>
              <div className="text-[#d4a017] font-black text-4xl">25 000 <span className="text-lg font-normal text-blue-200">FCFA/mois</span></div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm text-blue-100 mb-8 max-w-xs mx-auto">
              <div className="flex items-center gap-2">✅ 4 lavages/mois</div>
              <div className="flex items-center gap-2">✅ Priorité planning</div>
              <div className="flex items-center gap-2">✅ Sans engagement</div>
              <div className="flex items-center gap-2">✅ Résiliation libre</div>
            </div>
            <a
              href="https://wa.me/221783290324?text=Bonjour%20GAYE%20LAVAGE%2C%20je%20voudrais%20souscrire%20à%20l%27abonnement%20mensuel%20!"
              target="_blank" rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              📱 Souscrire via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#d4a017] text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black text-[#0d1b2e] mb-3">Une question sur nos tarifs ?</h2>
          <p className="text-[#0d1b2e]/70 mb-6">Contactez-nous directement sur WhatsApp, on répond rapidement !</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="https://wa.me/221783290324" target="_blank" rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
              📱 ADAMA — 78 329 03 24
            </a>
            <a href="https://wa.me/221774845384" target="_blank" rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
              📱 CHEIKH — 77 484 53 84
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
