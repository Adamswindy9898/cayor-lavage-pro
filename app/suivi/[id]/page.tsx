'use client'
import { useState, useEffect, use } from 'react'
import dynamic from 'next/dynamic'

const API = 'http://localhost:8000'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false, loading: () => (
  <div className="w-full h-full flex items-center justify-center bg-[#0f0a0a] rounded-xl">
    <div className="text-center">
      <div className="text-3xl mb-2">🗺️</div>
      <p className="text-[#9ca3af] text-sm">Chargement de la carte...</p>
    </div>
  </div>
)})

type ReservationData = {
  id: number
  nom: string
  formule: string
  date: string
  heure: string
  statut: string
  adresse: string
  quartier: string
  ville: string
}

type Position = { lat: number; lng: number; updated_at: string }

const STATUS_INFO: Record<string, { label: string; color: string; emoji: string; desc: string }> = {
  en_attente:  { label: 'En attente',     color: 'text-yellow-400', emoji: '⏳', desc: "Votre réservation est reçue. Nous allons confirmer bientôt." },
  confirme:    { label: 'Confirmé',       color: 'text-blue-400',   emoji: '✅', desc: "Votre réservation est confirmée. L'agent se prépare." },
  en_route:    { label: 'En route',       color: 'text-orange-400', emoji: '🚐', desc: "Notre fourgon est en route vers vous !" },
  en_cours:    { label: 'Lavage en cours',color: 'text-[#ef4444]',  emoji: '🧼', desc: "Le lavage de votre véhicule est en cours." },
  termine:     { label: 'Terminé',        color: 'text-green-400',  emoji: '🎉', desc: "Votre véhicule est propre ! Merci de votre confiance." },
  annule:      { label: 'Annulé',         color: 'text-gray-400',   emoji: '❌', desc: "Cette réservation a été annulée." },
}

const ETAPES = ['en_attente', 'confirme', 'en_route', 'en_cours', 'termine']

export default function SuiviPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [reservation, setReservation] = useState<ReservationData | null>(null)
  const [position, setPosition] = useState<Position | null>(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const rRes = await fetch(`${API}/reservations`)
        if (rRes.ok) {
          const data = await rRes.json()
          const found = data.reservations.find((r: ReservationData) => r.id === parseInt(id))
          if (found) setReservation(found)
          else setNotFound(true)
        }
        const pRes = await fetch(`${API}/agent/position/${id}`)
        if (pRes.ok) setPosition(await pRes.json())
      } catch { /* offline */ }
    }
    fetchAll()
    const t = setInterval(fetchAll, 5000)
    return () => clearInterval(t)
  }, [id])

  if (notFound) return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
      <div className="glass-card p-10 text-center max-w-sm">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-white font-black text-xl mb-2">Réservation introuvable</h2>
        <p className="text-[#9ca3af] text-sm">Vérifiez votre lien de suivi.</p>
      </div>
    </div>
  )

  const info = reservation ? (STATUS_INFO[reservation.statut] || STATUS_INFO.en_attente) : null
  const etapeIdx = reservation ? ETAPES.indexOf(reservation.statut) : 0

  return (
    <div className="min-h-screen bg-[#080808]">
      {/* Header */}
      <div className="bg-[#100a0a] border-b border-[rgba(220,38,38,0.15)] px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🚐</span>
            <span className="text-white font-black text-base">CAYOR LAVAGE PRO</span>
          </div>
          <span className="text-[#9ca3af] text-xs">Suivi réservation #{id}</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-5">

        {/* Statut principal */}
        {info && (
          <div className="glass-card p-6 text-center">
            <div className="text-5xl mb-3">{info.emoji}</div>
            <div className={`font-black text-2xl mb-2 ${info.color}`}>{info.label}</div>
            <p className="text-[#9ca3af] text-sm">{info.desc}</p>
          </div>
        )}

        {/* Barre de progression */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between relative">
            {/* Ligne de fond */}
            <div className="absolute top-4 left-[10%] right-[10%] h-0.5 bg-[rgba(220,38,38,0.1)]" />
            {/* Ligne remplie */}
            <div className="absolute top-4 left-[10%] h-0.5 bg-gradient-to-r from-[#ef4444] to-[#dc2626] transition-all duration-700"
              style={{ width: `${(etapeIdx / (ETAPES.length - 1)) * 80}%` }} />

            {ETAPES.map((e, i) => {
              const done = i <= etapeIdx
              const current = i === etapeIdx
              return (
                <div key={e} className="flex flex-col items-center gap-1.5 relative z-10">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                    done ? 'bg-gradient-to-br from-[#ef4444] to-[#dc2626] text-white shadow-[0_2px_10px_rgba(220,38,38,0.5)]' : 'bg-[#1a0a0a] border border-[rgba(220,38,38,0.2)] text-[#4b5563]'
                  } ${current ? 'scale-110' : ''}`}>
                    {STATUS_INFO[e]?.emoji}
                  </div>
                  <span className={`text-[9px] font-semibold hidden md:block ${done ? 'text-[#f87171]' : 'text-[#4b5563]'}`}>
                    {STATUS_INFO[e]?.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Carte */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-3 border-b border-[rgba(220,38,38,0.1)] flex items-center justify-between">
            <span className="text-white font-semibold text-sm">📍 Position du fourgon</span>
            {position && (
              <span className="text-green-400 text-xs bg-green-400/10 px-2 py-0.5 rounded-full border border-green-400/20 animate-pulse">
                ● En direct
              </span>
            )}
            {!position && (
              <span className="text-[#6b7280] text-xs">En attente du chauffeur</span>
            )}
          </div>
          <div className="h-64 md:h-80">
            {position ? (
              <MapView lat={position.lat} lng={position.lng} />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#0f0a0a] gap-3">
                <div className="text-4xl">🚐</div>
                <p className="text-[#9ca3af] text-sm">Le fourgon n'est pas encore en route</p>
                <p className="text-[#4b5563] text-xs">La carte apparaîtra quand l'agent démarre</p>
              </div>
            )}
          </div>
        </div>

        {/* Détails réservation */}
        {reservation && (
          <div className="glass-card p-5">
            <h3 className="text-white font-bold mb-4 text-sm">📋 Détails de votre réservation</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { lbl: 'Client',   val: reservation.nom },
                { lbl: 'Formule',  val: reservation.formule },
                { lbl: 'Date',     val: reservation.date },
                { lbl: 'Heure',    val: reservation.heure },
                { lbl: 'Adresse',  val: `${reservation.quartier}, ${reservation.ville}` },
              ].map(d => (
                <div key={d.lbl}>
                  <div className="text-[#6b7280] text-xs mb-0.5">{d.lbl}</div>
                  <div className="text-white font-semibold">{d.val}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact */}
        <div className="glass-card p-5 text-center">
          <p className="text-[#9ca3af] text-sm mb-3">Un problème ? Contactez-nous :</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="https://wa.me/221773900761" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600/20 border border-green-600/30 text-green-400 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-green-600/30 transition-all">
              📱 ADAMA
            </a>
            <a href="https://wa.me/221773900761" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600/20 border border-green-600/30 text-green-400 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-green-600/30 transition-all">
              📱 CHEIKH
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
