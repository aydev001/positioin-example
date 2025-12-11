"use client"

interface StatsCardProps {
  number: string
  unit: string
  label: string
  company: string
}

export function StatsCard({ number, unit, label, company }: StatsCardProps) {
  return (
    <div className="relative group p-6 bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors duration-300">
      {/* Absolutely Positioned Background Element */}
      <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-tr from-accent/30 to-primary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="relative z-10">
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-3xl font-bold">{number}</span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{label}</p>
        <p className="text-sm font-semibold text-foreground">{company}</p>
      </div>
    </div>
  )
}
