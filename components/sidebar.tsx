"use client"

import { Home, Zap, Settings, Users, BarChart3, HelpCircle } from "lucide-react"
import { useState } from "react"

const sidebarItems = [
  { icon: Home, label: "Dashboard", href: "#" },
  { icon: Zap, label: "Features", href: "#" },
  { icon: BarChart3, label: "Analytics", href: "#" },
  { icon: Users, label: "Team", href: "#" },
  { icon: Settings, label: "Settings", href: "#" },
  { icon: HelpCircle, label: "Help", href: "#" },
]

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard")

  return (
    <aside className="fixed left-0 top-20 h-[calc(100vh-80px)] w-64 bg-secondary border-r border-border sticky hidden md:flex flex-col p-6 gap-4 overflow-y-auto">
      <div className="space-y-1">
        {sidebarItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveItem(item.label)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeItem === item.label ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
            }`}
          >
            <item.icon size={20} />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Decorative Element */}
      <div className="mt-auto pt-6 border-t border-border">
        <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-4">
          <p className="text-xs font-medium text-foreground mb-2">Pro Tip</p>
          <p className="text-xs text-muted-foreground">Explore advanced features to unlock full potential</p>
        </div>
      </div>
    </aside>
  )
}
