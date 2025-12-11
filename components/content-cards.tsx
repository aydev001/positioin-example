"use client"

import { ArrowRight, Zap, Shield, Rocket } from "lucide-react"
import { FeatureCard } from "./feature-card"
import { StatsCard } from "./stats-card"

export function ContentCards() {
  return (
    <div className="p-6 md:p-12 space-y-12">
      {/* Hero Section */}
      <section className="space-y-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Build the future faster</h1>
          <p className="text-lg text-muted-foreground max-w-2xl text-pretty">
            Empower your entire organization to create at the speed of thought, while ensuring security remains at the
            forefront.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2 w-fit">
            Get Started
            <ArrowRight size={18} />
          </button>
          <button className="px-8 py-3 border border-border rounded-full font-semibold hover:bg-muted transition-colors inline-flex items-center gap-2 w-fit">
            Watch Demo
            <span className="inline-block w-6 h-6 bg-primary rounded-full flex items-center justify-center ml-1">
              <span className="w-2 h-2 bg-primary-foreground rounded-full"></span>
            </span>
          </button>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard number="20" unit="days" label="Saved on builds" company="Netflix" />
        <StatsCard number="98%" unit="faster" label="Time to market" company="TripAdvisor" />
        <StatsCard number="300%" unit="increase" label="In SEO" company="Box" />
        <StatsCard number="6x" unit="faster" label="To build + deploy" company="eBay" />
      </section>

      {/* Features Grid */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold tracking-tight">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={Zap}
            title="Lightning Fast"
            description="Experience blazing fast performance with optimized infrastructure and caching strategies."
          />
          <FeatureCard
            icon={Shield}
            title="Enterprise Security"
            description="Bank-level security with end-to-end encryption and compliance certifications."
          />
          <FeatureCard
            icon={Rocket}
            title="Scale Infinitely"
            description="Built to scale from startup to enterprise with zero downtime deployments."
          />
          <FeatureCard
            icon={Zap}
            title="Developer Friendly"
            description="Intuitive APIs and comprehensive documentation for rapid development."
          />
          <FeatureCard
            icon={Shield}
            title="Real-time Collaboration"
            description="Work together seamlessly with real-time updates and conflict resolution."
          />
          <FeatureCard
            icon={Rocket}
            title="Global Infrastructure"
            description="Deploy worldwide with automatic failover and edge computing capabilities."
          />
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 border border-border overflow-hidden">
        {/* Decorative Element */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Make teamwork seamless</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mb-8 text-pretty">
            Tools for your team and stakeholders to share feedback and iterate faster. Collaborate in real-time with
            built-in comments and suggestions.
          </p>

          <div className="bg-card border border-border rounded-lg p-4 md:p-6">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6 py-12">
        <h2 className="text-4xl font-bold tracking-tight">Ready to get started?</h2>
        <p className="text-lg text-muted-foreground">Join thousands of teams building incredible products.</p>
        <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors">
          Start Free Trial
        </button>
      </section>
    </div>
  )
}
