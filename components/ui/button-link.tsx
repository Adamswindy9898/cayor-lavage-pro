import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ButtonLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  external?: boolean
  variant?: 'gold' | 'outline' | 'ghost' | 'green' | 'dark'
  size?: 'sm' | 'default' | 'lg'
  onClick?: () => void
}

const base = "inline-flex items-center justify-center font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer"

const variants = {
  gold:    "bg-gradient-to-r from-[#fcd34d] to-[#d4a017] hover:from-[#fde68a] hover:to-[#fcd34d] text-[#080808] shadow-[0_4px_24px_rgba(212,160,23,0.45)] hover:shadow-[0_8px_32px_rgba(212,160,23,0.65)] hover:-translate-y-0.5",
  outline: "border border-[rgba(212,160,23,0.35)] text-[#fbbf24] hover:bg-[rgba(212,160,23,0.08)] hover:border-[rgba(212,160,23,0.6)]",
  ghost:   "text-[#fbbf24] hover:text-white hover:bg-white/5",
  green:   "bg-[#25d366] hover:bg-[#1ebe57] text-white shadow-[0_4px_16px_rgba(37,211,102,0.3)] hover:-translate-y-0.5",
  dark:    "bg-[#110e08] hover:bg-[#1a1408] text-white border border-[rgba(212,160,23,0.2)] hover:border-[rgba(212,160,23,0.4)]",
}

const sizes = {
  sm:      "text-sm h-9 px-4 gap-1.5",
  default: "text-sm h-10 px-5 gap-2",
  lg:      "text-base h-12 px-7 gap-2",
}

export function ButtonLink({ href, children, className, external, variant = 'gold', size = 'default', onClick }: ButtonLinkProps) {
  const cls = cn(base, variants[variant], sizes[size], className)
  if (external) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>{children}</a>
  }
  return <Link href={href} className={cls} onClick={onClick}>{children}</Link>
}
