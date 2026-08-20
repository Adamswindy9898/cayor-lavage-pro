'use client'
import { useState, useEffect, useCallback } from 'react'
import { ButtonLink } from '@/components/ui/button-link'

const API = 'http://localhost:8000'
const ADMIN_PWD = 'gaye2026'

type Reservation = {
  id: number
  nom: string
  telephone: string
  adresse: string
  quartier: string
  ville: string
  formule: string
  date: string
  heure: string
  paiement: string
  message?: string
  statut: string
  created_at: string
}

const STATUS_LABELS: Record<string, { label: string; cls: string; emoji: string }> = {
  en_attente:  { label: 'En attente',  cls: 'status-waiting',   emoji: '⏳' },
  confirme:    { label: 'Confirmé',    cls: 'status-confirmed', emoji: '✅' },
  en_route:    { label: 'En route',    cls: 'status-enroute',   emoji: '🚐' },
  en_cours:    { label: 'En cours',    cls: 'status-enroute',   emoji: '🧼' },
  termine:     { label: 'Terminé',     cls: 'status-done',      emoji: '🎉' },
  annule:      { label: 'Annulé',      cls: 'status-cancelled', emoji: '❌' },
}

const STATUT_FLOW = ['en_attente', 'confirme', 'en_route', 'en_cours', 'termine']

export default function Admin() {
  const [auth, setAuth] = useState(false)
  const [pwd, setPwd] = useState('')
  const [error, setError] = useState('')
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [stats, setStats] = useState<{ total_reservations: number; par_statut: Record<string, number>; par_formule: Record<string, number> } | null>(null)
  const [filtre, setFiltre] = useState('tous')
  const [loading, setLoading] = useState(false)
  const [apiOk, setApiOk] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const [rRes, sRes] = await Promise.all([
        fetch(`${API}/reservations`),
        fetch(`${API}/stats`),
      ])
      if (rRes.ok) setReservations((await rRes.json()).reservations.reverse())
      if (sRes.ok) setStats(await sRes.json())
      setApiOk(true)
    } catch {
      setApiOk(false)
    }
  }, [])

  useEffect(() => {
    if (auth) {
      fetchData()
      const t = setInterval(fetchData, 10000)
      return () => clearInterval(t)
    }
  }, [auth, fetchData])

  const messageWhatsApp: Record<string, (r: Reservation) => string> = {
    confirme: (r) =>
      `Bonjour ${r.nom} 👋\n\nVotre réservation *CLP Cayor Lavage Pro* est confirmée !\n\n✅ *Formule :* ${r.formule}\n📅 *Date :* ${r.date} à ${r.heure}\n📍 *Adresse :* ${r.adresse}, ${r.quartier}\n\nNotre équipe sera chez vous à l'heure. Merci de votre confiance !\n\n🚐 _CLP — Votre voiture, notre priorité_`,
    en_route: (r) =>
      `Bonjour ${r.nom} 🚐\n\n*Notre fourgon CLP est en route vers vous !*\n\nFormule : ${r.formule}\nAdresse : ${r.adresse}, ${r.quartier}\n\nPréparez votre véhicule, nous arrivons bientôt !\n\n📞 77 390 07 61`,
    en_cours: (r) =>
      `Bonjour ${r.nom} 🧼\n\n*Le lavage de votre véhicule est en cours !*\n\nFormule : ${r.formule}\n\nNous travaillons avec soin pour vous donner le meilleur résultat.\n\n🚐 _CLP — La qualité à domicile_`,
    termine: (r) =>
      `Bonjour ${r.nom} 🎉\n\n*Votre véhicule est propre comme neuf !*\n\n✨ Formule ${r.formule} terminée avec succès.\n\nMerci de votre confiance ! N'oubliez pas de nous laisser un avis ⭐⭐⭐⭐⭐\n\nÀ très bientôt chez CLP !\n📞 77 390 07 61`,
    annule: (r) =>
      `Bonjour ${r.nom},\n\nVotre réservation CLP du ${r.date} à ${r.heure} a été annulée.\n\nPour reprogrammer : 📞 77 390 07 61\n\n_CLP Cayor Lavage Pro_`,
  }

  const updateStatut = async (id: number, statut: string, reservation: Reservation) => {
    setLoading(true)
    try {
      await fetch(`${API}/reservations/${id}/statut`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(statut),
      })
      await fetchData()
    } catch { /* backend offline */ }

    // Envoyer WhatsApp au client
    const msgFn = messageWhatsApp[statut]
    if (msgFn) {
      const tel = reservation.telephone.replace(/\D/g, '')
      const fullTel = tel.startsWith('221') ? tel : `221${tel}`
      const msg = encodeURIComponent(msgFn(reservation))
      window.open(`https://wa.me/${fullTel}?text=${msg}`, '_blank')
    }

    setLoading(false)
  }

  const login = () => {
    if (pwd === ADMIN_PWD) { setAuth(true); setError('') }
    else setError('Mot de passe incorrect')
  }

  if (!auth) return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
      <div className="glass-card p-8 w-full max-w-sm text-center">
        <div className="text-4xl mb-4">🔐</div>
        <h1 className="text-white font-black text-2xl mb-1">Admin</h1>
        <p className="text-[#9ca3af] text-sm mb-6">CAYOR LAVAGE PRO</p>
        <input
          type="password"
          value={pwd}
          onChange={e => setPwd(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && login()}
          placeholder="Mot de passe"
          className="w-full bg-[#120c0c] border border-[rgba(220,38,38,0.2)] text-white rounded-xl px-4 py-3 text-sm mb-3 focus:outline-none focus:border-[rgba(220,38,38,0.5)] placeholder:text-[#4b5563]"
        />
        {error && <p className="text-red-400 text-xs mb-3">{error}</p>}
        <button onClick={login}
          className="w-full bg-gradient-to-r from-[#ef4444] to-[#dc2626] text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity">
          Connexion
        </button>
        <p className="text-[#4b5563] text-xs mt-4">Mot de passe : <span className="text-[#f87171]">gaye2026</span></p>
      </div>
    </div>
  )

  const filtered = filtre === 'tous' ? reservations : reservations.filter(r => r.statut === filtre)

  return (
    <div className="min-h-screen bg-[#080808]">
      {/* Header */}
      <div className="bg-[#100a0a] border-b border-[rgba(220,38,38,0.15)] px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚐</span>
            <div>
              <div className="text-white font-black text-lg">CAYOR LAVAGE PRO</div>
              <div className="text-[#dc2626] text-xs">Tableau de bord Admin</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {!apiOk && <span className="text-yellow-400 text-xs bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">⚠ Backend hors ligne</span>}
            <ButtonLink href="/agent" size="sm" variant="outline">🚐 Page Agent</ButtonLink>
            <ButtonLink href="/" size="sm" variant="dark">← Site</ButtonLink>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total réservations', val: stats.total_reservations, icon: '📋', color: 'text-white' },
              { label: 'En attente',   val: stats.par_statut?.en_attente  || 0, icon: '⏳', color: 'text-yellow-400' },
              { label: 'En route',     val: (stats.par_statut?.en_route || 0) + (stats.par_statut?.en_cours || 0), icon: '🚐', color: 'text-orange-400' },
              { label: 'Terminés',     val: stats.par_statut?.termine     || 0, icon: '✅', color: 'text-green-400' },
            ].map((s, i) => (
              <div key={i} className="glass-card p-5">
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className={`font-black text-3xl ${s.color}`}>{s.val}</div>
                <div className="text-[#6b7280] text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Filtres */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { val: 'tous',       label: 'Tous' },
            { val: 'en_attente', label: '⏳ En attente' },
            { val: 'confirme',   label: '✅ Confirmés' },
            { val: 'en_route',   label: '🚐 En route' },
            { val: 'en_cours',   label: '🧼 En cours' },
            { val: 'termine',    label: '🎉 Terminés' },
          ].map(f => (
            <button key={f.val} onClick={() => setFiltre(f.val)}
              className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${filtre === f.val ? 'bg-[#dc2626] border-[#dc2626] text-white' : 'border-[rgba(220,38,38,0.2)] text-[#9ca3af] hover:border-[rgba(220,38,38,0.4)]'}`}>
              {f.label}
            </button>
          ))}
          <button onClick={fetchData}
            className="text-xs font-semibold px-4 py-2 rounded-full border border-[rgba(255,255,255,0.1)] text-[#9ca3af] hover:text-white ml-auto">
            🔄 Actualiser
          </button>
        </div>

        {/* Liste réservations */}
        {!apiOk ? (
          <div className="glass-card p-12 text-center">
            <div className="text-4xl mb-4">⚠️</div>
            <p className="text-white font-bold mb-2">Backend Python non démarré</p>
            <p className="text-[#9ca3af] text-sm mb-4">Lancez : <code className="bg-[#1a0a0a] px-2 py-1 rounded text-[#f87171]">uvicorn main:app --reload</code></p>
            <p className="text-[#9ca3af] text-sm">dans le dossier <code className="text-[#d4a017]">gaye-lavage-api</code></p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-white font-semibold">Aucune réservation</p>
            <p className="text-[#9ca3af] text-sm mt-1">Les réservations apparaîtront ici</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(r => {
              const s = STATUS_LABELS[r.statut] || STATUS_LABELS.en_attente
              const idx = STATUT_FLOW.indexOf(r.statut)
              const next = idx >= 0 && idx < STATUT_FLOW.length - 1 ? STATUT_FLOW[idx + 1] : null

              return (
                <div key={r.id} className="glass-card p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ef4444] to-[#dc2626] flex items-center justify-center text-white font-black">
                        {r.nom[0]}
                      </div>
                      <div>
                        <div className="text-white font-bold">{r.nom}</div>
                        <div className="text-[#6b7280] text-xs">{r.telephone}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${s.cls}`}>
                        {s.emoji} {s.label}
                      </span>
                      <span className="text-[#4b5563] text-xs">#{r.id}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 text-sm">
                    <div>
                      <div className="text-[#6b7280] text-xs mb-0.5">Formule</div>
                      <div className="text-white font-semibold">{r.formule}</div>
                    </div>
                    <div>
                      <div className="text-[#6b7280] text-xs mb-0.5">Date & Heure</div>
                      <div className="text-white font-semibold">{r.date} · {r.heure}</div>
                    </div>
                    <div>
                      <div className="text-[#6b7280] text-xs mb-0.5">Adresse</div>
                      <div className="text-white font-semibold">{r.quartier}, {r.ville}</div>
                    </div>
                    <div>
                      <div className="text-[#6b7280] text-xs mb-0.5">Paiement</div>
                      <div className="text-white font-semibold">{r.paiement}</div>
                    </div>
                  </div>

                  {r.message && (
                    <div className="bg-[#1a0a0a] border border-[rgba(220,38,38,0.1)] rounded-lg px-4 py-2 text-sm text-[#9ca3af] mb-4">
                      💬 {r.message}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Bouton lien suivi */}
                    <ButtonLink href={`/suivi/${r.id}`} size="sm" variant="outline">
                      📍 Lien suivi client
                    </ButtonLink>

                    {/* Appeler */}
                    <a href={`tel:${r.telephone}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 h-9 rounded-xl border border-[rgba(255,255,255,0.1)] text-[#9ca3af] hover:text-white hover:border-white/20 transition-all">
                      📞 Appeler
                    </a>

                    {/* WhatsApp */}
                    <a href={`https://wa.me/221${r.telephone.replace(/\D/g,'')}?text=Bonjour%20${r.nom}%2C%20votre%20r%C3%A9servation%20GAYE%20LAVAGE%20est%20confirm%C3%A9e%20!`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 h-9 rounded-xl bg-green-600/20 border border-green-600/30 text-green-400 hover:bg-green-600/30 transition-all">
                      📱 WhatsApp
                    </a>

                    {/* Changer statut */}
                    {next && (
                      <button onClick={() => updateStatut(r.id, next, r)} disabled={loading}
                        className="inline-flex items-center gap-1.5 text-sm font-bold px-4 h-9 rounded-xl bg-gradient-to-r from-[#fcd34d] to-[#d4a017] text-[#080808] shadow-[0_2px_12px_rgba(212,160,23,0.3)] hover:opacity-90 disabled:opacity-50 transition-all ml-auto">
                        {STATUS_LABELS[next]?.emoji} → {STATUS_LABELS[next]?.label}
                      </button>
                    )}
                    {r.statut !== 'annule' && r.statut !== 'termine' && (
                      <button onClick={() => updateStatut(r.id, 'annule', r)} disabled={loading}
                        className="text-xs text-[#6b7280] hover:text-red-400 transition-colors px-2">
                        Annuler
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
