'use client'
import { useState, useEffect, useRef } from 'react'

const API = 'http://localhost:8000'

export default function AgentPage() {
  const [statut, setStatut] = useState<'idle' | 'tracking' | 'error'>('idle')
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [reservationId, setReservationId] = useState('')
  const [message, setMessage] = useState('')
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const sendPosition = async (lat: number, lng: number, resId: string) => {
    try {
      await fetch(`${API}/agent/position`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reservation_id: parseInt(resId), lat, lng }),
      })
    } catch { /* offline */ }
  }

  const startTracking = () => {
    if (!reservationId) { setMessage('Entrez le numéro de réservation'); return }
    if (!navigator.geolocation) { setMessage('GPS non disponible'); return }

    setStatut('tracking')
    setMessage('GPS activé — position envoyée toutes les 5 secondes')

    const updatePos = () => {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const { latitude, longitude } = pos.coords
          setCoords({ lat: latitude, lng: longitude })
          sendPosition(latitude, longitude, reservationId)
        },
        () => setMessage('Erreur GPS — vérifiez les permissions')
      )
    }

    updatePos()
    intervalRef.current = setInterval(updatePos, 5000)
  }

  const stopTracking = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setStatut('idle')
    setMessage('Suivi arrêté')
  }

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current) }, [])

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
      <div className="glass-card p-8 w-full max-w-sm text-center">
        <div className="text-5xl mb-4">{statut === 'tracking' ? '📡' : '🚐'}</div>
        <h1 className="text-white font-black text-2xl mb-1">Page Agent</h1>
        <p className="text-[#9ca3af] text-sm mb-6">CAYOR LAVAGE PRO — Chauffeur</p>

        {statut === 'idle' && (
          <>
            <div className="mb-4">
              <label className="block text-[#9ca3af] text-sm mb-2 text-left">Numéro de réservation</label>
              <input
                type="number"
                value={reservationId}
                onChange={e => setReservationId(e.target.value)}
                placeholder="Ex: 12"
                className="w-full bg-[#120c0c] border border-[rgba(220,38,38,0.2)] text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[rgba(220,38,38,0.5)] placeholder:text-[#4b5563]"
              />
            </div>
            <button onClick={startTracking}
              className="w-full bg-gradient-to-r from-[#ef4444] to-[#dc2626] text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity">
              📍 Démarrer le suivi GPS
            </button>
          </>
        )}

        {statut === 'tracking' && (
          <>
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
              <div className="text-green-400 font-bold text-sm mb-1">✅ Suivi actif</div>
              {coords && (
                <div className="text-[#9ca3af] text-xs">
                  📍 {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                </div>
              )}
            </div>
            <div className="text-[#9ca3af] text-xs mb-4">
              Réservation #{reservationId} · Position envoyée toutes les 5s
            </div>
            <button onClick={stopTracking}
              className="w-full border border-[rgba(220,38,38,0.3)] text-[#f87171] font-bold py-3 rounded-xl hover:bg-[rgba(220,38,38,0.07)] transition-all">
              ⏹ Arrêter le suivi
            </button>
          </>
        )}

        {message && (
          <p className="text-[#9ca3af] text-xs mt-4 bg-[#120c0c] rounded-lg px-3 py-2">{message}</p>
        )}

        <div className="mt-6 pt-5 border-t border-[rgba(220,38,38,0.1)]">
          <p className="text-[#4b5563] text-xs">Le client voit votre position en temps réel sur sa page de suivi.</p>
        </div>
      </div>
    </div>
  )
}
