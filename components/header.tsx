"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-background border-b border-border z-50 flex items-center px-6 md:px-12">
      <div className="w-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">V</span>
          </div>
          <span className="hidden sm:inline font-bold text-lg tracking-tight">Platform</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-foreground hover:text-accent transition-colors text-sm">
            Features
          </a>
          <a href="#" className="text-foreground hover:text-accent transition-colors text-sm">
            Pricing
          </a>
          <a href="#" className="text-foreground hover:text-accent transition-colors text-sm">
            Docs
          </a>
          <a href="#" className="text-foreground hover:text-accent transition-colors text-sm">
            About
          </a>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors text-sm">
            Get Started
          </button>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-background border-b border-border md:hidden">
          <nav className="flex flex-col p-4 gap-4">
            <a href="#" className="text-foreground hover:text-accent transition-colors">
              Features
            </a>
            <a href="#" className="text-foreground hover:text-accent transition-colors">
              Pricing
            </a>
            <a href="#" className="text-foreground hover:text-accent transition-colors">
              Docs
            </a>
            <a href="#" className="text-foreground hover:text-accent transition-colors">
              About
            </a>
            <button className="w-full px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors">
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
