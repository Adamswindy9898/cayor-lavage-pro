'use client'
import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button-link'

const formules = [
  'Extérieur — 5 000 FCFA',
  'Standard — 10 000 FCFA',
  'Premium — 18 000 FCFA',
  '0km / Neuf — 45 000 FCFA',
  'Lavage Moquette — Sur devis',
  'Maison Neuve — Sur devis',
]
const creneaux = ['08h00', '09h00', '10h00', '11h00', '14h00', '15h00', '16h00', '17h00']

function ReservationForm() {
  const searchParams = useSearchParams()
  const formuleParam = searchParams.get('formule') ?? ''
  const defaultFormule = formules.find(f => f.startsWith(formuleParam)) ?? ''

  const [form, setForm] = useState({
    nom: '', telephone: '', adresse: '', quartier: '',
    ville: 'Thiès', formule: defaultFormule, date: '',
    heure: '', paiement: '', message: '',
  })
  const [loading, setLoading] = useState(false)
  const [envoye, setEnvoye] = useState(false)

  const set = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      await fetch('http://localhost:8000/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, formule: form.formule.split(' — ')[0] }),
      })
    } catch { /* backend optionnel */ }

    const msg = `Bonjour CLP Cayor Lavage Pro 🚐\n\n*Nouvelle réservation :*\n👤 ${form.nom}\n📱 ${form.telephone}\n📍 ${form.adresse}, ${form.quartier}, ${form.ville}\n🧼 ${form.formule}\n📅 ${form.date} à ${form.heure}\n💳 ${form.paiement}${form.message ? `\n📝 ${form.message}` : ''}`
    window.open(`https://wa.me/221773900761?text=${encodeURIComponent(msg)}`, '_blank')
    setEnvoye(true)
    setLoading(false)
  }

  if (envoye) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-5">✅</div>
        <h2 className="text-2xl font-black text-white mb-3">Réservation envoyée !</h2>
        <p className="text-[#9ca3af] mb-2">Votre message a été envoyé sur WhatsApp.</p>
        <p className="text-[#9ca3af] mb-8">Nous vous confirmons votre créneau très rapidement !</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <ButtonLink href="/">Retour à l'accueil</ButtonLink>
          <button onClick={() => setEnvoye(false)}
            className="inline-flex items-center justify-center font-semibold rounded-lg transition-all h-9 px-4 text-sm border border-white/20 text-white hover:bg-white/5">
            Nouvelle réservation
          </button>
        </div>
      </div>
    )
  }

  const step = (n: string, label: string, optional?: boolean) => (
    <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
      <span className={`w-6 h-6 rounded-full ${optional ? 'bg-[#6b7280]' : 'bg-[#3b82f6]'} text-white text-xs flex items-center justify-center font-black`}>{n}</span>
      {label}
      {optional && <span className="text-[#6b7280] font-normal text-sm ml-1">(optionnel)</span>}
    </h3>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
        {step('1', 'Vos informations')}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-[#9ca3af] text-sm">Prénom & Nom *</Label>
            <Input value={form.nom} onChange={e => set('nom', e.target.value)} required
              placeholder="Ex: Moussa Diallo"
              className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-[#4b5563] focus:border-[#3b82f6]" />
          </div>
          <div className="space-y-2">
            <Label className="text-[#9ca3af] text-sm">Téléphone *</Label>
            <Input value={form.telephone} onChange={e => set('telephone', e.target.value)} required
              placeholder="+221 7X XXX XX XX"
              className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-[#4b5563] focus:border-[#3b82f6]" />
          </div>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
        {step('2', 'Adresse de lavage')}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-2">
            <Label className="text-[#9ca3af] text-sm">Adresse exacte *</Label>
            <Input value={form.adresse} onChange={e => set('adresse', e.target.value)} required
              placeholder="Rue, numéro, description..."
              className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-[#4b5563] focus:border-[#3b82f6]" />
          </div>
          <div className="space-y-2">
            <Label className="text-[#9ca3af] text-sm">Quartier *</Label>
            <Input value={form.quartier} onChange={e => set('quartier', e.target.value)} required
              placeholder="Ex: Médina..."
              className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-[#4b5563] focus:border-[#3b82f6]" />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <Label className="text-[#9ca3af] text-sm">Ville *</Label>
          <Select value={form.ville} onValueChange={v => set('ville', v ?? '')}>
            <SelectTrigger className="w-36 bg-[#1a1a1a] border-white/10 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] border-white/10">
              <SelectItem value="Thiès" className="text-white">Thiès</SelectItem>
              <SelectItem value="Dakar" className="text-white">Dakar</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
        {step('3', 'Votre lavage')}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="text-[#9ca3af] text-sm">Formule *</Label>
            <Select value={form.formule} onValueChange={v => set('formule', v ?? '')}>
              <SelectTrigger className="bg-[#1a1a1a] border-white/10 text-white">
                <SelectValue placeholder="Choisir..." />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/10">
                {formules.map(f => <SelectItem key={f} value={f} className="text-white">{f}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-[#9ca3af] text-sm">Date *</Label>
            <Input type="date" value={form.date} onChange={e => set('date', e.target.value)} required
              min={new Date().toISOString().split('T')[0]}
              className="bg-[#1a1a1a] border-white/10 text-white focus:border-[#3b82f6]" />
          </div>
          <div className="space-y-2">
            <Label className="text-[#9ca3af] text-sm">Heure *</Label>
            <Select value={form.heure} onValueChange={v => set('heure', v ?? '')}>
              <SelectTrigger className="bg-[#1a1a1a] border-white/10 text-white">
                <SelectValue placeholder="Choisir..." />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/10">
                {creneaux.map(h => <SelectItem key={h} value={h} className="text-white">{h}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
        {step('4', 'Mode de paiement')}
        <div className="flex flex-wrap gap-3">
          {['Wave', 'Orange Money', 'Cash (à la fin du service)'].map(p => (
            <label key={p} className={`flex items-center gap-2 px-4 py-3 rounded-xl border cursor-pointer transition-all text-sm font-medium ${form.paiement === p ? 'border-[#3b82f6] bg-[#3b82f6]/10 text-white' : 'border-white/10 text-[#9ca3af] hover:border-white/20'}`}>
              <input type="radio" name="paiement" value={p} checked={form.paiement === p}
                onChange={e => set('paiement', e.target.value)} required className="accent-[#3b82f6]" />
              {p}
            </label>
          ))}
        </div>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
        {step('5', 'Message', true)}
        <Textarea value={form.message} onChange={e => set('message', e.target.value)}
          placeholder="Précisions sur la voiture, accès, instructions particulières..."
          rows={3}
          className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-[#4b5563] focus:border-[#3b82f6] resize-none" />
      </div>

      <button type="submit" disabled={loading}
        className="w-full inline-flex items-center justify-center font-black text-base rounded-xl transition-all h-14 bg-[#3b82f6] hover:bg-[#2563eb] text-white shadow-[0_4px_24px_rgba(59,130,246,0.35)] hover:shadow-[0_6px_32px_rgba(59,130,246,0.5)] disabled:opacity-60 disabled:cursor-not-allowed">
        {loading ? '⏳ Envoi en cours...' : '📱 Envoyer ma réservation via WhatsApp →'}
      </button>
      <p className="text-center text-xs text-[#6b7280]">
        Votre demande est envoyée sur WhatsApp. Nous confirmons le créneau rapidement !
      </p>
    </form>
  )
}

export default function Reservation() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <section className="bg-[#0d0d0d] border-b border-white/10 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="section-label">Réservation</span>
          <h1 className="text-4xl font-black text-white mb-3">Réserver un lavage.</h1>
          <p className="text-[#9ca3af] text-lg">Remplissez le formulaire — votre demande part directement sur WhatsApp.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4">
          <Suspense fallback={<div className="text-center py-10 text-[#9ca3af]">Chargement...</div>}>
            <ReservationForm />
          </Suspense>

          <div className="mt-8 bg-[#111111] border border-white/10 rounded-2xl p-6 text-center">
            <p className="text-[#9ca3af] text-sm font-semibold mb-4">Ou contactez-nous directement :</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <ButtonLink href="https://wa.me/221773900761" variant="green" external>📱 ADAMA — 77 390 07 61</ButtonLink>
              <ButtonLink href="https://wa.me/221773900761" variant="green" external>📱 CHEIKH — 77 390 07 61</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
