'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ButtonLink } from '@/components/ui/button-link'

const services = [
  {
    title: 'Express',
    duree: '30 min',
    prix: '3 000',
    desc: 'Prélavage haute pression, shampoing carrosserie, rinçage à l\'eau claire, séchage microfibre, brillance jantes.',
    photo: '/service-express.jpg',
    bg: 'from-[#0a1520] to-[#0f0d08]',
  },
  {
    title: 'Intérieur + Extérieur',
    duree: '1h',
    prix: '7 000',
    desc: 'Aspiration intégrale, nettoyage plastiques et cuir, vitres intérieures, tableau de bord, sièges.',
    photo: '/service-interieur.jpg',
    bg: 'from-[#0a1520] to-[#0f0d08]',
    populaire: true,
  },
  {
    title: 'Complet',
    duree: '1h30',
    prix: '10 000',
    desc: 'La formule intégrale : extérieur + intérieur + finition pour un véhicule impeccable de A à Z.',
    photo: '/service-complet.jpg',
    bg: 'from-[#0a1520] to-[#0f0d08]',
  },
  {
    title: 'Premium Detailing',
    duree: '3h',
    prix: '15 000',
    desc: 'Lavage complet + polissage express, cire de protection et finitions detailing professionnelles.',
    photo: '/service-premium.jpg',
    bg: 'from-[#0a1520] to-[#0f0d08]',
  },
]

const avantages = [
  { icon: '🏠', titre: 'À domicile',           desc: "Nous venons chez vous ou à votre bureau. Zéro déplacement de votre part." },
  { icon: '✨', titre: 'Produits pro',          desc: 'Produits professionnels adaptés à tous types de véhicules.' },
  { icon: '⚡', titre: 'Service rapide',        desc: "Intervenons rapidement selon vos disponibilités, même en urgence." },
  { icon: '⭐', titre: 'Satisfaction garantie', desc: "Votre voiture, notre priorité. Résultat impeccable garanti." },
  { icon: '🌿', titre: 'Éco-responsable',       desc: "Utilisation optimisée de l'eau, produits biodégradables." },
  { icon: '🚐', titre: 'Fourgon équipé',        desc: 'Karcher, aspirateur, produits pro — tout embarqué dans notre fourgon.' },
]

const temoignages = [
  { nom: 'Moussa D.',   ville: 'Thiès', avis: "Service exceptionnel ! Mon Toyota est comme neuf après le Premium Detailing. L'équipe est vraiment professionnelle." },
  { nom: 'Fatou S.',    ville: 'Thiès', avis: "J'ai pris l'abonnement mensuel, c'est pratique et économique. Je recommande CLP les yeux fermés !" },
  { nom: 'Ibrahima N.', ville: 'Thiès', avis: "Le fourgon CLP est arrivé à l'heure, le travail était impeccable. Voiture brillante comme au showroom." },
  { nom: 'Aïcha Ba',    ville: 'Dakar', avis: 'Réservation simple par WhatsApp, paiement Wave sans problème. Très bon service, je suis cliente fidèle.' },
  { nom: 'Ousmane K.',  ville: 'Thiès', avis: "Rapport qualité/prix imbattable. L'équipe CLP est sympa et minutieuse. Merci !" },
  { nom: 'Mariama L.',  ville: 'Thiès', avis: 'Intervention rapide, résultat top. Je suis cliente régulière maintenant. 5 étoiles !' },
]

const faqs = [
  { q: 'Comment réserver ?',                  r: 'Appelez ou WhatsApp le 77 390 07 61 ou réservez directement sur ce site.' },
  { q: "Avez-vous besoin d'un point d'eau ?", r: "Non ! Notre fourgon est équipé de tout : karcher, aspirateur, produits et réservoir d'eau." },
  { q: 'Quelles zones couvrez-vous ?',        r: 'Thiès et ses environs. Contactez-nous pour confirmer votre quartier.' },
  { q: 'Quels modes de paiement ?',           r: 'Wave, Orange Money et cash à la fin du service.' },
  { q: 'SUV et 4x4 pris en charge ?',         r: "Oui ! Un supplément de 1 000 à 2 000 FCFA s'applique selon le modèle." },
]

export default function Home() {
  const [faqOuvert, setFaqOuvert] = useState<number | null>(null)

  return (
    <div className="bg-[#080808] overflow-x-hidden">

      {/* ══════════ HERO ══════════ */}
      <section className="relative min-h-[92vh] flex items-center">
        {/* Fond photo/vidéo */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Photo hero — voiture brillante après lavage */}
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/service-express.jpg')" }} />
          {/* Overlay dégradé */}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.65) 50%, rgba(8,8,8,0.85) 100%)' }} />
        </div>

        {/* Orbs animés */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="orb absolute top-[-80px] right-[-60px] w-[550px] h-[550px] bg-[#d4a017]/10" />
          <div className="orb orb-2 absolute bottom-[-80px] left-[-80px] w-[450px] h-[450px] bg-[#d4a017]/7" />
          <div className="absolute inset-0 opacity-[0.02]"
            style={{ backgroundImage: 'linear-gradient(rgba(212,160,23,0.6) 1px,transparent 1px),linear-gradient(90deg,rgba(212,160,23,0.6) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-28 relative z-10 w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">🚐 CLP · Thiès & Environs</span>
              <h1 className="text-5xl md:text-[3.8rem] font-black text-white leading-[1.08] mb-4 tracking-tight">
                Votre véhicule<br />
                <span className="gradient-text">comme neuf,</span><br />
                sans bouger<br />de chez vous !
              </h1>
              <p className="text-[#9ca3af] text-lg mb-3 leading-relaxed max-w-md">
                <span className="text-[#fbbf24] font-semibold">Cayor Lavage Pro</span> — Lavage · Nettoyage · Detailing<br />
                à domicile à Thiès et environs. Dès <span className="text-[#fcd34d] font-semibold">3 000 FCFA</span>.
              </p>
              <p className="text-[#6b7280] italic text-sm mb-8">"Votre voiture, notre priorité."</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/reservation" size="lg">Réserver maintenant →</ButtonLink>
                <ButtonLink href="https://wa.me/221773900761?text=Bonjour%20CLP%2C%20je%20voudrais%20r%C3%A9server%20un%20lavage%20!" size="lg" variant="outline" external>
                  📱 WhatsApp
                </ButtonLink>
              </div>

              <div className="flex items-center gap-5 mt-9 pt-7 border-t border-[rgba(212,160,23,0.12)]">
                {[
                  { val: '500+', lbl: 'Clients' },
                  { val: '4.9★', lbl: 'Note' },
                  { val: '100%', lbl: 'Satisfaits' },
                ].map((b, i) => (
                  <div key={i} className="text-center">
                    <div className="gradient-text font-black text-xl">{b.val}</div>
                    <div className="text-[#6b7280] text-xs mt-0.5">{b.lbl}</div>
                  </div>
                ))}
                <div className="w-px h-8 bg-[rgba(212,160,23,0.2)] mx-1" />
                <div className="text-[#6b7280] text-xs leading-relaxed">Lun–Sam<br />8h00–19h00</div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { nb: '500+', label: 'Clients satisfaits', icon: '👥' },
                { nb: '4.9★', label: 'Note moyenne',       icon: '⭐' },
                { nb: '4',    label: 'Formules dispo',     icon: '🧼' },
                { nb: '24h',  label: 'Disponibilité',      icon: '⚡' },
              ].map((s, i) => (
                <div key={i} className="glass-card p-6 text-center">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="stat-number mb-1">{s.nb}</div>
                  <div className="text-[#6b7280] text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="shine-divider" />

      {/* ══════════ BADGES ══════════ */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🏠', label: 'À domicile' },
              { icon: '⚡', label: 'Service rapide' },
              { icon: '🔧', label: 'Produits pro' },
              { icon: '✅', label: 'Satisfaction garantie' },
            ].map((a, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-sm font-semibold text-[#9ca3af] bg-[rgba(212,160,23,0.04)] border border-[rgba(212,160,23,0.1)] rounded-xl py-3 hover:border-[rgba(212,160,23,0.3)] hover:text-[#fbbf24] transition-all">
                <span>{a.icon}</span>{a.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ POURQUOI NOUS ══════════ */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="section-label">Pourquoi CLP</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              La propreté à domicile,<br /><span className="gradient-text">le résultat professionnel.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {avantages.map((a, i) => (
              <div key={i} className="glow-card p-6">
                <span className="text-3xl mb-4 block">{a.icon}</span>
                <h3 className="text-white font-bold text-lg mb-2">{a.titre}</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section className="py-24 bg-[#0a0805]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="section-label">Nos prestations</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Auto · Moquette · <span className="gradient-text">Maison neuve.</span>
            </h2>
            <Link href="/tarifs" className="text-sm text-[#d4a017] hover:text-[#fcd34d] transition-colors">Voir tous les tarifs →</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <div key={i} className={`flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.3)] border ${
                s.populaire ? 'border-[#d4a017] shadow-[0_0_20px_rgba(212,160,23,0.2)]' : 'border-gray-100'
              }`}>
                {/* Photo avec badge durée */}
                <div className="relative h-48 overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-cover bg-center bg-gradient-to-br ${s.bg}`}
                    style={{ backgroundImage: `url('${s.photo}')` }}
                  />
                  {/* Overlay si pas de photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  {/* Badge durée */}
                  <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    🕐 {s.duree}
                  </div>
                  {s.populaire && (
                    <div className="absolute top-3 left-3 bg-[#d4a017] text-[#080808] text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wider">
                      ⭐ Populaire
                    </div>
                  )}
                </div>

                {/* Contenu */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-black text-gray-900 text-lg mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{s.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-[#d4a017] font-black text-2xl">{s.prix}</span>
                      <span className="text-gray-400 text-xs ml-1">FCFA</span>
                    </div>
                    <ButtonLink href={`/reservation?formule=${encodeURIComponent(s.title)}`} size="sm">
                      Réserver
                    </ButtonLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ NOUVEAUX SERVICES ══════════ */}
      <section className="py-16 bg-[#0a0805]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="section-label">Nouveaux services</span>
            <h2 className="text-2xl md:text-3xl font-black text-white">
              On ne s'arrête pas à la voiture !
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">

            {/* Moquettes */}
            <div className="glass-card p-7 flex gap-5 items-start">
              <div className="text-5xl shrink-0">🧹</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-black text-xl">Lavage Moquettes</h3>
                  <span className="gradient-text font-black text-lg">500 – 1 000 <span className="text-[#4b5563] text-xs font-normal">FCFA/m²</span></span>
                </div>
                <p className="text-[#9ca3af] text-sm leading-relaxed mb-4">
                  Nettoyage en profondeur de vos moquettes à domicile. Bureaux, salons, chambres — résultat impeccable avec nos machines professionnelles.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Moquette maison', 'Bureau / salle', 'Hôtel', 'Tapis orientaux'].map(t => (
                    <span key={t} className="text-[10px] font-semibold px-2 py-1 rounded-full bg-[rgba(212,160,23,0.1)] border border-[rgba(212,160,23,0.2)] text-[#fbbf24]">{t}</span>
                  ))}
                </div>
                <ButtonLink href="/reservation?formule=Lavage%20Moquette" size="sm">Demander un devis →</ButtonLink>
              </div>
            </div>

            {/* Maisons neuves */}
            <div className="glass-card p-7 flex gap-5 items-start">
              <div className="text-5xl shrink-0">🏠</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-black text-xl">Maisons Neuves</h3>
                  <span className="gradient-text font-black text-lg">Sur devis</span>
                </div>
                <p className="text-[#9ca3af] text-sm leading-relaxed mb-4">
                  Nettoyage complet après construction avant emménagement. Poussière de chantier, vitres, sols, sanitaires — on remet tout à neuf.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Villa neuve', 'Appartement', 'Bureau neuf', 'Après chantier'].map(t => (
                    <span key={t} className="text-[10px] font-semibold px-2 py-1 rounded-full bg-[rgba(212,160,23,0.1)] border border-[rgba(212,160,23,0.2)] text-[#fbbf24]">{t}</span>
                  ))}
                </div>
                <ButtonLink href="/reservation?formule=Maison%20Neuve" size="sm">Demander un devis →</ButtonLink>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════ ÉTAPES ══════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#d4a017]/5" />
        </div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <span className="section-label">Comment ça marche</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              4 étapes pour un véhicule <span className="gradient-text">impeccable.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-7 left-[18%] right-[18%] h-px"
              style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.4), transparent)' }} />
            {[
              { n: '01', icon: '📱', titre: 'Réservez',     desc: 'Appelez, WhatsApp ou formulaire en ligne.' },
              { n: '02', icon: '📅', titre: 'Date & lieu',  desc: 'Choisissez votre créneau et adresse.' },
              { n: '03', icon: '🚐', titre: 'CLP arrive',   desc: 'Notre fourgon équipé vient chez vous.' },
              { n: '04', icon: '✨', titre: 'Résultat',     desc: 'Votre voiture brille comme neuve !' },
            ].map((e, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4 group relative z-10">
                <div className="step-num group-hover:scale-110 transition-transform">{e.n}</div>
                <div className="text-3xl">{e.icon}</div>
                <h3 className="text-white font-bold">{e.titre}</h3>
                <p className="text-[#9ca3af] text-sm">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ GALERIE ══════════ */}
      <section id="galerie" className="py-24 bg-[#0a0805]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="section-label">Nos réalisations</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Avant → Après · <span className="gradient-text">CLP fait la différence.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { titre: 'Toyota Corolla', formule: 'Complet' },
              { titre: 'Peugeot 308',    formule: 'Premium Detailing' },
              { titre: 'BMW Série 3',    formule: 'Int. + Ext.' },
              { titre: 'Hyundai Tucson', formule: 'Complet' },
              { titre: 'Mercedes C200', formule: 'Premium Detailing' },
              { titre: 'Renault Duster', formule: 'Int. + Ext.' },
            ].map((v, i) => (
              <div key={i} className="glass-card overflow-hidden group">
                <div className="grid grid-cols-2 h-44">
                  <div className="bg-[#0f0d08] flex items-center justify-center border-r border-[rgba(212,160,23,0.08)] relative">
                    <div className="text-center">
                      <div className="text-4xl grayscale group-hover:grayscale-0 transition-all duration-500">🚗</div>
                      <div className="text-[#4b5563] text-[10px] mt-1 font-bold uppercase tracking-wider">AVANT</div>
                    </div>
                    <div className="absolute top-2 left-2 bg-red-600/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">SALE</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#150f05] to-[#0f0d08] flex items-center justify-center relative">
                    <div className="text-center">
                      <div className="text-4xl">✨</div>
                      <div className="gradient-text text-[10px] mt-1 font-bold uppercase tracking-wider">APRÈS</div>
                    </div>
                    <div className="absolute top-2 right-2 bg-green-600/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">PROPRE</div>
                  </div>
                </div>
                <div className="p-4 border-t border-[rgba(212,160,23,0.08)]">
                  <p className="text-white text-sm font-semibold">{v.titre}</p>
                  <p className="text-[#4b5563] text-xs mt-0.5">Formule {v.formule} · Thiès</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ TÉMOIGNAGES ══════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#d4a017]/5 blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#d4a017]/4 blur-[100px]" />
        </div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <span className="section-label">Avis clients</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              Ils nous font <span className="gradient-text">confiance.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {temoignages.map((t, i) => (
              <div key={i} className="glass-card p-6">
                <div className="flex mb-3">
                  {Array(5).fill(0).map((_, j) => <span key={j} className="text-[#d4a017] text-sm">★</span>)}
                </div>
                <p className="text-[#d1d5db] text-sm leading-relaxed italic mb-5">"{t.avis}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#fcd34d] to-[#d4a017] flex items-center justify-center text-[#080808] font-black text-sm">
                    {t.nom[0]}
                  </div>
                  <div>
                    <div className="text-white text-sm font-bold">{t.nom}</div>
                    <div className="text-[#4b5563] text-xs">{t.ville} · Client vérifié ✅</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="py-24 bg-[#0a0805]">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="section-label">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">Questions fréquentes.</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className={`rounded-xl overflow-hidden border transition-all duration-200 ${faqOuvert === i ? 'border-[rgba(212,160,23,0.4)] bg-[#0f0d08]' : 'border-[rgba(212,160,23,0.08)] bg-[#0f0d08]/60'}`}>
                <button onClick={() => setFaqOuvert(faqOuvert === i ? null : i)}
                  className="w-full text-left px-6 py-4 flex justify-between items-center text-white font-semibold text-sm gap-4">
                  {f.q}
                  <span className={`text-[#d4a017] text-xl shrink-0 transition-transform duration-200 ${faqOuvert === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {faqOuvert === i && (
                  <div className="px-6 pb-5 text-[#9ca3af] text-sm leading-relaxed border-t border-[rgba(212,160,23,0.08)] pt-3">{f.r}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA FINAL ══════════ */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#d4a017]/8" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(212,160,23,0.04) 0%, transparent 50%, rgba(212,160,23,0.03) 100%)' }} />
        </div>
        <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
          <span className="section-label">Prêt ?</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Votre voiture mérite<br /><span className="gradient-text">le meilleur.</span>
          </h2>
          <p className="text-[#9ca3af] text-lg mb-10">Réservez maintenant — CLP vient chez vous !</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <ButtonLink href="/reservation" size="lg">Réserver en ligne →</ButtonLink>
            <ButtonLink href="https://wa.me/221773900761?text=Bonjour%20CLP%2C%20je%20voudrais%20r%C3%A9server%20!" size="lg" variant="green" external>📱 WhatsApp</ButtonLink>
            <ButtonLink href="tel:+221773900761" size="lg" variant="outline" external>📞 77 390 07 61</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
