'use client'
import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

const formules = ['Extérieur — 5 000 FCFA', 'Standard — 10 000 FCFA', 'Premium — 18 000 FCFA', '0km / Neuf — 45 000 FCFA']
const creneaux = ['08h00', '09h00', '10h00', '11h00', '12h00', '14h00', '15h00', '16h00', '17h00']
const paiements = ['Wave', 'Orange Money', 'Cash (à la fin du service)']

function ReservationForm() {
  const searchParams = useSearchParams()
  const formuleParam = searchParams.get('formule') || ''
  const defaultFormule = formules.find(f => f.startsWith(formuleParam)) || ''

  const [form, setForm] = useState({
    nom: '',
    telephone: '',
    adresse: '',
    quartier: '',
    ville: 'Thiès',
    formule: defaultFormule,
    date: '',
    heure: '',
    paiement: '',
    message: '',
  })
  const [envoye, setEnvoye] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Bonjour GAYE LAVAGE 🚐

*Nouvelle réservation :*
👤 Nom : ${form.nom}
📱 Téléphone : ${form.telephone}
📍 Adresse : ${form.adresse}, ${form.quartier}, ${form.ville}
🧼 Formule : ${form.formule}
📅 Date : ${form.date}
🕐 Heure : ${form.heure}
💳 Paiement : ${form.paiement}
${form.message ? `📝 Message : ${form.message}` : ''}

Merci !`

    const url = `https://wa.me/221783290324?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')
    setEnvoye(true)
  }

  if (envoye) {
    return (
      <div className="text-center py-16 px-4">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-black text-[#1a3a6b] mb-3">Réservation envoyée !</h2>
        <p className="text-gray-600 mb-2">Votre message a été envoyé sur WhatsApp.</p>
        <p className="text-gray-600 mb-8">Nous vous confirmons votre créneau très rapidement !</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-primary">Retour à l'accueil</Link>
          <button onClick={() => setEnvoye(false)} className="btn-secondary bg-[#1a3a6b] text-white px-6 py-3 rounded-lg font-bold">
            Nouvelle réservation
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Infos personnelles */}
      <div className="bg-[#f4f6fa] rounded-2xl p-6">
        <h3 className="font-bold text-[#1a3a6b] text-lg mb-4">👤 Vos informations</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Prénom & Nom *</label>
            <input
              name="nom" value={form.nom} onChange={handleChange} required
              placeholder="Ex: Moussa Diallo"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Numéro de téléphone *</label>
            <input
              name="telephone" value={form.telephone} onChange={handleChange} required
              placeholder="+221 7X XXX XX XX"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
            />
          </div>
        </div>
      </div>

      {/* Adresse */}
      <div className="bg-[#f4f6fa] rounded-2xl p-6">
        <h3 className="font-bold text-[#1a3a6b] text-lg mb-4">📍 Adresse de lavage</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Adresse exacte *</label>
            <input
              name="adresse" value={form.adresse} onChange={handleChange} required
              placeholder="Rue, numéro, description..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Quartier *</label>
            <input
              name="quartier" value={form.quartier} onChange={handleChange} required
              placeholder="Ex: Médina, Randoulène..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Ville *</label>
          <select
            name="ville" value={form.ville} onChange={handleChange}
            className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
          >
            <option>Thiès</option>
            <option>Dakar</option>
          </select>
        </div>
      </div>

      {/* Formule & Créneau */}
      <div className="bg-[#f4f6fa] rounded-2xl p-6">
        <h3 className="font-bold text-[#1a3a6b] text-lg mb-4">🧼 Votre lavage</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Formule *</label>
            <select
              name="formule" value={form.formule} onChange={handleChange} required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
            >
              <option value="">Choisir...</option>
              {formules.map(f => <option key={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Date souhaitée *</label>
            <input
              type="date" name="date" value={form.date} onChange={handleChange} required
              min={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Heure souhaitée *</label>
            <select
              name="heure" value={form.heure} onChange={handleChange} required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white"
            >
              <option value="">Choisir...</option>
              {creneaux.map(h => <option key={h}>{h}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Paiement */}
      <div className="bg-[#f4f6fa] rounded-2xl p-6">
        <h3 className="font-bold text-[#1a3a6b] text-lg mb-4">💳 Mode de paiement</h3>
        <div className="flex flex-wrap gap-3">
          {paiements.map(p => (
            <label key={p} className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all ${form.paiement === p ? 'border-[#1a3a6b] bg-blue-50' : 'border-gray-200 bg-white'}`}>
              <input
                type="radio" name="paiement" value={p}
                checked={form.paiement === p}
                onChange={handleChange}
                className="accent-[#1a3a6b]"
                required
              />
              <span className="font-medium text-sm">{p}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Message optionnel */}
      <div className="bg-[#f4f6fa] rounded-2xl p-6">
        <h3 className="font-bold text-[#1a3a6b] text-lg mb-4">📝 Message (optionnel)</h3>
        <textarea
          name="message" value={form.message} onChange={handleChange}
          placeholder="Précisions sur la voiture, accès, instructions particulières..."
          rows={3}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] bg-white resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-[#d4a017] hover:bg-[#f0c040] text-[#0d1b2e] font-black text-lg py-4 rounded-2xl transition-all hover:shadow-xl"
      >
        📱 Envoyer ma réservation via WhatsApp →
      </button>
      <p className="text-center text-sm text-gray-400">
        Votre demande sera envoyée sur WhatsApp. Nous vous confirmons le créneau rapidement !
      </p>
    </form>
  )
}

export default function Reservation() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#1a3a6b] py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl font-black text-white mb-3">
            Réserver un <span className="text-[#d4a017]">Lavage</span>
          </h1>
          <p className="text-blue-200 text-lg">
            Remplissez le formulaire — votre demande part directement sur WhatsApp
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <Suspense fallback={<div className="text-center py-10 text-gray-400">Chargement...</div>}>
            <ReservationForm />
          </Suspense>
        </div>
      </section>

      {/* Contact direct */}
      <section className="pb-16 bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-[#f4f6fa] rounded-2xl p-6 text-center">
            <p className="text-gray-600 font-semibold mb-4">Ou contactez-nous directement :</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="https://wa.me/221783290324" target="_blank" rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-3 rounded-xl transition-colors text-sm">
                📱 ADAMA — 78 329 03 24
              </a>
              <a href="https://wa.me/221774845384" target="_blank" rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-3 rounded-xl transition-colors text-sm">
                📱 CHEIKH — 77 484 53 84
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
