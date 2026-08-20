import Link from 'next/link'
import { ButtonLink } from '@/components/ui/button-link'

const articles = [
  {
    slug: 'entretien-voiture-thies',
    titre: 'Comment bien entretenir sa voiture à Thiès',
    resume: "La poussière, la chaleur et les routes de Thiès abîment votre voiture rapidement. Voici 5 conseils simples pour garder votre véhicule en parfait état toute l'année.",
    date: '15 Août 2026',
    icon: '🚗',
    temps: '3 min',
    tags: ['Entretien', 'Thiès'],
  },
  {
    slug: 'lavage-voiture-domicile-avantages',
    titre: 'Pourquoi le lavage à domicile est meilleur',
    resume: "Aller à la station de lavage vous fait perdre du temps et de l'argent. Découvrez pourquoi le lavage à domicile avec CLP est la meilleure solution pour votre voiture.",
    date: '10 Août 2026',
    icon: '🏠',
    temps: '4 min',
    tags: ['Domicile', 'Conseils'],
  },
  {
    slug: 'detailing-voiture-senegal',
    titre: 'Le detailing auto : qu\'est-ce que c\'est ?',
    resume: "Le detailing, c'est le nettoyage en profondeur de votre véhicule. Intérieur, extérieur, protection — découvrez pourquoi de plus en plus de Sénégalais y font appel.",
    date: '5 Août 2026',
    icon: '✨',
    temps: '5 min',
    tags: ['Detailing', 'Premium'],
  },
  {
    slug: 'proteger-voiture-soleil-senegal',
    titre: 'Protéger sa voiture du soleil au Sénégal',
    resume: "Le soleil sénégalais est l'ennemi numéro 1 de votre carrosserie. Cire de protection, pare-soleil, parking ombragé — nos conseils pour éviter la décoloration.",
    date: '1 Août 2026',
    icon: '☀️',
    temps: '3 min',
    tags: ['Protection', 'Conseils'],
  },
  {
    slug: 'nettoyer-interieur-voiture',
    titre: '5 astuces pour garder l\'intérieur propre',
    resume: "Entre les enfants, la nourriture et la poussière, l'intérieur de votre voiture se salit vite. Voici 5 astuces simples et efficaces pour le garder impeccable.",
    date: '25 Juillet 2026',
    icon: '🧹',
    temps: '4 min',
    tags: ['Intérieur', 'Astuces'],
  },
  {
    slug: 'abonnement-lavage-mensuel',
    titre: 'L\'abonnement mensuel CLP : économisez chaque mois',
    resume: "Avec l'abonnement mensuel CLP, payez moins et recevez plus. 4 lavages par mois livrés chez vous — découvrez comment économiser chaque mois.",
    date: '20 Juillet 2026',
    icon: '🔁',
    temps: '2 min',
    tags: ['Abonnement', 'Économies'],
  },
]

export default function Blog() {
  return (
    <div className="bg-[#080808] min-h-screen">

      {/* Header */}
      <section className="bg-[#0a0805] border-b border-[rgba(212,160,23,0.12)] py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="section-label">Blog CLP</span>
          <h1 className="text-4xl font-black text-white mb-3">
            Conseils <span className="gradient-text">entretien auto</span>
          </h1>
          <p className="text-[#9ca3af] text-lg">
            Astuces, conseils et actualités pour garder votre voiture impeccable à Thiès.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a, i) => (
              <article key={i} className="glass-card overflow-hidden flex flex-col group">
                {/* Image placeholder */}
                <div className="bg-gradient-to-br from-[#1a1408] to-[#0f0d08] h-40 flex items-center justify-center border-b border-[rgba(212,160,23,0.08)]">
                  <span className="text-6xl">{a.icon}</span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  {/* Tags */}
                  <div className="flex gap-2 mb-3">
                    {a.tags.map(t => (
                      <span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[rgba(212,160,23,0.1)] border border-[rgba(212,160,23,0.2)] text-[#fbbf24]">
                        {t}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-white font-bold text-lg mb-2 group-hover:text-[#fbbf24] transition-colors">
                    {a.titre}
                  </h2>
                  <p className="text-[#9ca3af] text-sm leading-relaxed mb-4 flex-1">{a.resume}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-[rgba(212,160,23,0.08)]">
                    <div className="text-[#6b7280] text-xs">{a.date} · {a.temps} de lecture</div>
                    <span className="text-[#d4a017] text-xs font-semibold group-hover:translate-x-1 transition-transform inline-block">
                      Lire →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0a0805] text-center">
        <div className="max-w-xl mx-auto px-4">
          <div className="text-4xl mb-4">🚐</div>
          <h2 className="text-2xl font-black text-white mb-3">
            Prêt à avoir une voiture <span className="gradient-text">impeccable ?</span>
          </h2>
          <p className="text-[#9ca3af] mb-6">Réservez votre lavage CLP à domicile dès maintenant.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <ButtonLink href="/reservation" size="lg">Réserver maintenant →</ButtonLink>
            <ButtonLink href="https://wa.me/221773900761" variant="green" size="lg" external>📱 WhatsApp</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
