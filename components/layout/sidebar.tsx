"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, CalendarDays, Package, FileText,
  Headphones, TrendingUp, Network, Briefcase, ChevronDown, ChevronRight,
  Zap,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/crm", label: "CRM — Clientes", icon: Users },
  { href: "/diretores", label: "Diretores", icon: Briefcase },
  { href: "/eventos", label: "Eventos", icon: CalendarDays },
  { href: "/estoque", label: "Estoque", icon: Package },
  { href: "/atendimento", label: "Atendimento (CS)", icon: Headphones },
  { href: "/financeiro", label: "Financeiro", icon: FileText },
  { href: "/prospeccao", label: "Prospecção", icon: TrendingUp },
];

const businessUnits = [
  { label: "Angatu", color: "bg-amber-400" },
  { label: "GRPP", color: "bg-indigo-400" },
  { label: "Labels", color: "bg-emerald-400" },
  { label: "Corporativo", color: "bg-blue-400" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [buOpen, setBuOpen] = useState(false);

  return (
    <aside className="fixed left-0 top-0 h-full w-[260px] bg-[#0f1629] flex flex-col z-30 overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-base leading-tight">Command Center</div>
            <div className="text-white/40 text-xs">GRPP Eventos</div>
          </div>
        </div>
      </div>

      {/* Business Units Quick Filter */}
      <div className="px-3 pt-4 pb-2">
        <button
          onClick={() => setBuOpen(!buOpen)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-white/60 hover:text-white/90 hover:bg-white/5 text-xs font-medium transition-colors"
        >
          <span>UNIDADES DE NEGÓCIO</span>
          {buOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>
        {buOpen && (
          <div className="mt-1 px-3 space-y-1">
            {businessUnits.map((bu) => (
              <div key={bu.label} className="flex items-center gap-2 py-1">
                <div className={cn("w-2 h-2 rounded-full", bu.color)} />
                <span className="text-white/70 text-xs">{bu.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-0.5">
        <div className="px-3 pb-2 pt-1">
          <span className="text-white/30 text-[10px] font-semibold uppercase tracking-wider">Menu</span>
        </div>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "sidebar-nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium",
                active
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                  : "text-white/60 hover:text-white/90 hover:bg-white/5"
              )}
            >
              <Icon className={cn("w-4.5 h-4.5 flex-shrink-0", active ? "text-white" : "text-white/50")} size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center text-indigo-300 text-xs font-bold">
            GR
          </div>
          <div>
            <div className="text-white/80 text-xs font-medium">Admin GRPP</div>
            <div className="text-white/30 text-xs">admin@grpp.com.br</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
