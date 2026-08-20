'use client'
import { useState } from 'react'
import { ButtonLink } from '@/components/ui/button-link'

const REDUCTION = 10 // % de réduction pour l'ami
const RECOMPENSE = 'un lavage Standard gratuit' // récompense pour le parrain

export default function Parrainage() {
  const [nom, setNom] = useState('')
  const [code, setCode] = useState('')
  const [genere, setGenere] = useState(false)

  const genererCode = () => {
    if (!nom.trim()) return
    // Génère un code unique basé sur le nom
    const clean = nom.trim().toUpperCase().replace(/\s+/g, '').substring(0, 6)
    const num = Math.floor(Math.random() * 90 + 10)
    setCode(`CLP${clean}${num}`)
    setGenere(true)
  }

  const msgWhatsApp = `Bonjour ! 👋\n\nJe t'envoie mon code parrainage CLP 🚐\n\n*Code : ${code}*\n\nUtilise-le lors de ta prochaine réservation chez Cayor Lavage Pro et obtiens *${REDUCTION}% de réduction* sur ton lavage !\n\nRéserve ici : http://localhost:3001/reservation\n\n_CLP - Votre voiture, notre priorité_ ✨`

  return (
    <div className="bg-[#080808] min-h-screen">

      {/* Header */}
      <section className="bg-[#0a0805] border-b border-[rgba(212,160,23,0.12)] py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="section-label">🎁 Programme parrainage</span>
          <h1 className="text-4xl font-black text-white mb-3">
            Parrainez un ami,<br /><span className="gradient-text">gagnez tous les deux !</span>
          </h1>
          <p className="text-[#9ca3af] text-lg">
            Vous recommandez CLP → votre ami reçoit une réduction → vous gagnez un lavage gratuit.
          </p>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-black text-white">Comment ça marche ?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { n: '01', icon: '📲', titre: 'Générez votre code', desc: 'Entrez votre prénom et obtenez votre code unique CLP personnalisé.' },
              { n: '02', icon: '📤', titre: 'Partagez sur WhatsApp', desc: `Envoyez votre code à vos amis. Ils obtiennent ${REDUCTION}% de réduction sur leur premier lavage.` },
              { n: '03', icon: '🎁', titre: 'Recevez votre cadeau', desc: `Dès que votre ami réserve avec votre code, vous recevez ${RECOMPENSE} !` },
            ].map((e, i) => (
              <div key={i} className="glass-card p-6 text-center">
                <div className="step-num mx-auto mb-4">{e.n}</div>
                <div className="text-3xl mb-3">{e.icon}</div>
                <h3 className="text-white font-bold mb-2">{e.titre}</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>

          {/* Générateur de code */}
          <div className="glass-card p-8 max-w-lg mx-auto text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-white font-black text-xl mb-2">Générez votre code</h3>
            <p className="text-[#9ca3af] text-sm mb-6">Entrez votre prénom pour créer votre code unique</p>

            {!genere ? (
              <>
                <input
                  value={nom}
                  onChange={e => setNom(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && genererCode()}
                  placeholder="Votre prénom (ex: Moussa)"
                  className="w-full bg-[#110e08] border border-[rgba(212,160,23,0.2)] text-white rounded-xl px-4 py-3 text-sm mb-4 focus:outline-none focus:border-[rgba(212,160,23,0.5)] placeholder:text-[#4b5563]"
                />
                <button onClick={genererCode}
                  disabled={!nom.trim()}
                  className="w-full bg-gradient-to-r from-[#fcd34d] to-[#d4a017] text-[#080808] font-black py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40">
                  Générer mon code →
                </button>
              </>
            ) : (
              <>
                {/* Code généré */}
                <div className="bg-[#1a1408] border-2 border-[rgba(212,160,23,0.5)] rounded-2xl p-6 mb-5">
                  <p className="text-[#9ca3af] text-xs mb-2 uppercase tracking-wider">Votre code parrainage</p>
                  <div className="gradient-text font-black text-4xl tracking-widest mb-2">{code}</div>
                  <p className="text-[#6b7280] text-xs">Partagez ce code avec vos amis</p>
                </div>

                <div className="bg-[#0a0805] rounded-xl p-4 mb-5 text-sm text-[#9ca3af] text-left space-y-2">
                  <div className="flex items-center gap-2"><span className="text-[#fbbf24]">🎁</span> Votre ami : <span className="text-white font-semibold">{REDUCTION}% de réduction</span></div>
                  <div className="flex items-center gap-2"><span className="text-[#fbbf24]">✨</span> Vous recevez : <span className="text-white font-semibold">{RECOMPENSE}</span></div>
                </div>

                {/* Partager */}
                <a href={`https://wa.me/?text=${encodeURIComponent(msgWhatsApp)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1ebe57] text-white font-bold py-3 rounded-xl transition-all mb-3">
                  📤 Partager sur WhatsApp
                </a>

                <button onClick={() => { setGenere(false); setNom(''); setCode('') }}
                  className="text-[#6b7280] text-sm hover:text-white transition-colors">
                  Générer un autre code
                </button>
              </>
            )}
          </div>

          {/* Règles */}
          <div className="mt-12 glass-card p-6 max-w-lg mx-auto">
            <h4 className="text-white font-bold mb-4 text-sm">📋 Conditions du parrainage</h4>
            <ul className="space-y-2 text-[#9ca3af] text-sm">
              <li className="flex items-start gap-2"><span className="text-[#d4a017] shrink-0">•</span> Code valable pour tout nouveau client CLP</li>
              <li className="flex items-start gap-2"><span className="text-[#d4a017] shrink-0">•</span> Réduction de {REDUCTION}% appliquée sur la 1ère réservation</li>
              <li className="flex items-start gap-2"><span className="text-[#d4a017] shrink-0">•</span> Le parrain reçoit son lavage gratuit après confirmation</li>
              <li className="flex items-start gap-2"><span className="text-[#d4a017] shrink-0">•</span> Mentionnez le code lors de votre réservation WhatsApp</li>
              <li className="flex items-start gap-2"><span className="text-[#d4a017] shrink-0">•</span> Valable à Thiès et environs uniquement</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#0a0805] text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black text-white mb-3">Pas encore client CLP ?</h2>
          <p className="text-[#9ca3af] mb-6">Réservez votre premier lavage dès maintenant !</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <ButtonLink href="/reservation" size="lg">Réserver maintenant →</ButtonLink>
            <ButtonLink href="https://wa.me/221773900761" variant="green" size="lg" external>📱 77 390 07 61</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
