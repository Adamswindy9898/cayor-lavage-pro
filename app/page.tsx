'use client'
import { useState } from 'react'
import Link from 'next/link'

const services = [
  {
    icon: '🚿',
    title: 'Extérieur',
    duree: '45 min',
    prix: '5 000',
    description: 'Lavage complet de la carrosserie, rinçage haute pression, nettoyage des jantes.',
    couleur: 'bg-blue-50',
  },
  {
    icon: '🧹',
    title: 'Standard',
    duree: '1h30',
    prix: '10 000',
    description: 'Extérieur + aspirateur intérieur, nettoyage tableau de bord, vitres.',
    couleur: 'bg-blue-50',
    populaire: true,
  },
  {
    icon: '✨',
    title: 'Premium',
    duree: '2h30',
    prix: '18 000',
    description: 'Standard + polish carrosserie, cire protectrice, désodorisant professionnel.',
    couleur: 'bg-yellow-50',
  },
  {
    icon: '💎',
    title: '0km / Neuf',
    duree: '4h',
    prix: '45 000',
    description: 'Détailing complet, traitement cuir, vitres traitées, photos avant/après.',
    couleur: 'bg-blue-50',
  },
]

const temoignages = [
  { nom: 'Moussa D.', ville: 'Thiès', avis: 'Service exceptionnel ! Mon Toyota est comme neuf après la formule Premium. L\'agent est arrivé à l\'heure et le travail est impeccable.', note: 5 },
  { nom: 'Fatou S.', ville: 'Dakar', avis: 'J\'ai pris l\'abonnement mensuel, c\'est vraiment pratique. Plus besoin de me déplacer. Je recommande vivement !', note: 5 },
  { nom: 'Ibrahima N.', ville: 'Thiès', avis: 'La formule 0km sur ma BMW, c\'était impressionnant. Les photos avant/après montrent vraiment la différence. Bravo !', note: 5 },
  { nom: 'Aïcha Ba', ville: 'Dakar', avis: 'Réservation facile via WhatsApp, paiement Wave sans problème. Très bon service, je suis cliente fidèle.', note: 5 },
]

const faqs = [
  {
    q: 'Comment réserver un lavage ?',
    r: 'Vous pouvez réserver directement sur notre site en cliquant sur "Réserver maintenant", ou nous envoyer un message WhatsApp au +221 78 329 03 24.'
  },
  {
    q: 'Vous venez vraiment à domicile ?',
    r: 'Oui ! Notre fourgon est équipé de tout le matériel nécessaire : karcher, aspirateur, produits professionnels et réservoir d\'eau. Vous n\'avez rien à préparer.'
  },
  {
    q: 'Quelles sont les zones couvertes ?',
    r: 'Nous intervenons dans toute la région de Thiès et Dakar. Contactez-nous pour confirmer si votre quartier est couvert.'
  },
  {
    q: 'Quels modes de paiement acceptez-vous ?',
    r: 'Nous acceptons Wave, Orange Money et le paiement en espèces (cash) à la fin du service.'
  },
  {
    q: 'Combien de temps à l\'avance dois-je réserver ?',
    r: 'Idéalement la veille ou le matin pour un lavage l\'après-midi. En fonction de nos disponibilités, nous pouvons parfois intervenir le jour même.'
  },
]

export default function Home() {
  const [faqOuvert, setFaqOuvert] = useState<number | null>(null)

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative bg-[#1a3a6b] min-h-[90vh] flex items-center overflow-hidden">
        {/* Fond décoratif */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-[#d4a017] rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="bg-[#d4a017]/20 text-[#d4a017] px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                🚐 Service mobile à domicile — Thiès & Dakar
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
                Votre voiture{' '}
                <span className="text-[#d4a017]">propre comme neuve</span>
                {' '}sans bouger de chez vous
              </h1>
              <p className="text-blue-200 text-lg mb-8 leading-relaxed">
                Notre fourgon équipé vient chez vous avec tout le matériel professionnel.
                Résultat garanti — dès 5 000 FCFA.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/reservation" className="btn-primary text-base">
                  Réserver maintenant →
                </Link>
                <a
                  href="https://wa.me/221783290324?text=Bonjour%20GAYE%20LAVAGE%2C%20je%20voudrais%20r%C3%A9server%20un%20lavage%20!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-base"
                >
                  📱 WhatsApp
                </a>
              </div>
            </div>

            {/* Carte stats hero */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { nb: '500+', label: 'Clients satisfaits' },
                { nb: '4.9★', label: 'Note moyenne' },
                { nb: '4', label: 'Formules disponibles' },
                { nb: '1', label: 'Fourgon équipé' },
              ].map((s, i) => (
                <div key={i} className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center border border-white/20">
                  <div className="text-3xl font-black text-[#d4a017]">{s.nb}</div>
                  <div className="text-blue-200 text-sm mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== AVANTAGES ===== */}
      <section className="bg-[#d4a017] py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: '🏠', label: 'À domicile' },
              { icon: '⚡', label: 'Service rapide' },
              { icon: '💧', label: 'Produits pro' },
              { icon: '✅', label: 'Satisfaction garantie' },
            ].map((a, i) => (
              <div key={i} className="flex items-center justify-center gap-2 font-bold text-[#0d1b2e]">
                <span className="text-xl">{a.icon}</span>
                <span>{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMMENT ÇA MARCHE ===== */}
      <section className="py-20 bg-[#f4f6fa]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="section-title">Comment ça marche ?</h2>
          <p className="section-subtitle">Simple, rapide et sans stress</p>

          <div className="grid md:grid-cols-4 gap-8 mt-10">
            {[
              { step: '01', icon: '📱', title: 'Réservez', desc: 'Via notre site ou WhatsApp en moins de 2 minutes' },
              { step: '02', icon: '✅', title: 'Confirmation', desc: 'Nous confirmons votre créneau et l\'adresse' },
              { step: '03', icon: '🚐', title: 'On arrive', desc: 'Notre fourgon arrive chez vous à l\'heure' },
              { step: '04', icon: '✨', title: 'Résultat', desc: 'Votre voiture est propre comme neuf. On repart !' },
            ].map((e, i) => (
              <div key={i} className="relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-[#d4a017]/30 z-0" />
                )}
                <div className="card p-6 relative z-10">
                  <div className="text-xs font-bold text-[#d4a017] mb-2">ÉTAPE {e.step}</div>
                  <div className="text-4xl mb-3">{e.icon}</div>
                  <h3 className="font-bold text-[#1a3a6b] text-lg mb-2">{e.title}</h3>
                  <p className="text-gray-500 text-sm">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NOS SERVICES ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="section-title">Nos Formules</h2>
          <p className="section-subtitle">De l'essentiel au détailing complet</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {services.map((s, i) => (
              <div key={i} className={`card p-6 text-left relative ${s.populaire ? 'ring-2 ring-[#d4a017]' : ''}`}>
                {s.populaire && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#d4a017] text-[#0d1b2e] text-xs font-black px-3 py-1 rounded-full whitespace-nowrap">
                    ⭐ POPULAIRE
                  </div>
                )}
                <div className="text-4xl mb-3">{s.icon}</div>
                <h3 className="font-black text-[#1a3a6b] text-xl mb-1">{s.title}</h3>
                <div className="text-[#d4a017] font-black text-2xl mb-1">{s.prix} <span className="text-sm font-normal text-gray-400">FCFA</span></div>
                <div className="text-gray-400 text-sm mb-3">⏱ {s.duree}</div>
                <p className="text-gray-500 text-sm mb-5">{s.description}</p>
                <Link href="/reservation" className="block text-center bg-[#1a3a6b] hover:bg-[#2255a4] text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm">
                  Choisir →
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link href="/tarifs" className="btn-primary">
              Voir tous les tarifs →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== GALERIE AVANT/APRÈS ===== */}
      <section id="galerie" className="py-20 bg-[#f4f6fa]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="section-title">Nos Réalisations</h2>
          <p className="section-subtitle">Voyez la différence par vous-même</p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="card overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="bg-gray-300 h-40 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl">🚗</div>
                      <div className="text-xs text-gray-500 mt-1 font-semibold">AVANT</div>
                    </div>
                  </div>
                  <div className="bg-blue-100 h-40 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl">✨</div>
                      <div className="text-xs text-[#1a3a6b] mt-1 font-semibold">APRÈS</div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-sm font-semibold text-[#1a3a6b]">
                    {['Toyota Corolla — Formule Premium', 'Peugeot 308 — Formule 0km', 'BMW Série 3 — Formule Standard'][i]}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Thiès, Sénégal</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-gray-400 text-sm mt-6">
            📸 Ajoutez vos vraies photos dès le premier lavage pour rendre cette section encore plus impactante !
          </p>
        </div>
      </section>

      {/* ===== TÉMOIGNAGES ===== */}
      <section id="temoignages" className="py-20 bg-[#1a3a6b]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-2">Ce que disent nos clients</h2>
          <p className="text-blue-300 mb-10">Plus de 500 clients satisfaits à Thiès et Dakar</p>

          <div className="grid md:grid-cols-2 gap-6">
            {temoignages.map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur rounded-2xl p-6 text-left border border-white/10">
                <div className="flex mb-3">
                  {Array(t.note).fill(0).map((_, j) => (
                    <span key={j} className="text-[#d4a017] text-lg">★</span>
                  ))}
                </div>
                <p className="text-blue-100 italic mb-4">"{t.avis}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#d4a017] rounded-full flex items-center justify-center font-black text-[#0d1b2e]">
                    {t.nom[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{t.nom}</div>
                    <div className="text-blue-300 text-sm">{t.ville} — Client vérifié ✅</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title">Questions fréquentes</h2>
            <p className="section-subtitle">Tout ce que vous devez savoir</p>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  onClick={() => setFaqOuvert(faqOuvert === i ? null : i)}
                  className="w-full text-left px-6 py-4 font-semibold text-[#1a3a6b] flex justify-between items-center"
                >
                  {f.q}
                  <span className="text-[#d4a017] text-xl ml-4">{faqOuvert === i ? '−' : '+'}</span>
                </button>
                {faqOuvert === i && (
                  <div className="px-6 pb-4 text-gray-600 border-t border-gray-100 pt-3">
                    {f.r}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 bg-[#d4a017]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-[#0d1b2e] mb-4">
            Prêt à avoir une voiture propre ?
          </h2>
          <p className="text-[#0d1b2e]/70 text-lg mb-8">
            Réservez maintenant et nous venons chez vous dès aujourd'hui !
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/reservation"
              className="bg-[#1a3a6b] hover:bg-[#0d1b2e] text-white font-bold px-8 py-3 rounded-lg transition-colors">
              Réserver en ligne →
            </Link>
            <a
              href="https://wa.me/221783290324?text=Bonjour%20GAYE%20LAVAGE%2C%20je%20voudrais%20r%C3%A9server%20!"
              target="_blank" rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 rounded-lg transition-colors">
              📱 WhatsApp
            </a>
            <a href="tel:+221783290324"
              className="bg-white hover:bg-gray-100 text-[#1a3a6b] font-bold px-8 py-3 rounded-lg transition-colors">
              📞 Appeler
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
