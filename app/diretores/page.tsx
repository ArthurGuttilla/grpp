"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockDirectors } from "@/lib/mock-data";
import { BUSINESS_UNITS } from "@/lib/types";
import { formatDate, daysDiff } from "@/lib/utils";
import {
  Search, Plus, Linkedin, Phone, Mail, Clock, Calendar, Star,
  ChevronRight, AlertCircle, MessageSquare, Video, FileText,
  CheckCircle2, TrendingUp,
} from "lucide-react";
import type { Director } from "@/lib/types";

const STATUS_MAP: Record<Director["status"], { label: string; className: string }> = {
  ativo: { label: "Ativo", className: "bg-emerald-100 text-emerald-700" },
  prospecto: { label: "Em Prospecção", className: "bg-amber-100 text-amber-700" },
  inativo: { label: "Inativo", className: "bg-slate-100 text-slate-600" },
  perdido: { label: "Perdido", className: "bg-red-100 text-red-600" },
};

const INTERACTION_ICONS = {
  reuniao: Video,
  ligacao: Phone,
  evento: Calendar,
  proposta: FileText,
  whatsapp: MessageSquare,
  email: Mail,
};

const INTERACTION_LABELS = {
  reuniao: "Reunião",
  ligacao: "Ligação",
  evento: "Evento",
  proposta: "Proposta",
  whatsapp: "WhatsApp",
  email: "E-mail",
};

export default function DiretoresPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = mockDirectors.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.institution.toLowerCase().includes(search.toLowerCase()) ||
    d.role.toLowerCase().includes(search.toLowerCase())
  );

  const selectedDirector = selected ? mockDirectors.find((d) => d.id === selected) : null;

  const followUpAlerts = mockDirectors.filter((d) => {
    const days = daysDiff(d.lastContact);
    return days >= 60 && d.status === "ativo";
  });

  return (
    <div className="flex flex-col flex-1">
      <Header title="Diretores de Eventos" subtitle="Relationship Tracker — relacionamentos estratégicos B2B" />

      <div className="flex-1 p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Diretores Ativos", value: mockDirectors.filter(d => d.status === "ativo").length, color: "text-emerald-700" },
            { label: "Em Prospecção", value: mockDirectors.filter(d => d.status === "prospecto").length, color: "text-amber-700" },
            { label: "Follow-up Pendente", value: followUpAlerts.length, color: "text-red-600" },
            { label: "Oportunidades Abertas", value: mockDirectors.flatMap(d => d.openOpportunities || []).length, color: "text-indigo-700" },
          ].map(({ label, value, color }) => (
            <Card key={label}>
              <CardContent className="p-4">
                <div className={`text-2xl font-bold ${color}`}>{value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Follow-up Alerts */}
        {followUpAlerts.length > 0 && (
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-semibold text-amber-800">Follow-up Necessário</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {followUpAlerts.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelected(d.id)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-amber-200 text-sm hover:border-amber-400 transition-colors"
                  >
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    <span className="font-medium text-slate-900">{d.name}</span>
                    <span className="text-slate-500">— {daysDiff(d.lastContact)}d sem contato</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-5">
          {/* Left: List */}
          <div className="flex-1 min-w-0 space-y-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nome, instituição ou cargo..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 bg-white"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                <Plus className="w-4 h-4" /> Novo Diretor
              </button>
            </div>

            <Card>
              <div className="divide-y divide-slate-100">
                {filtered.map((director) => {
                  const bu = BUSINESS_UNITS[director.businessUnit];
                  const statusInfo = STATUS_MAP[director.status];
                  const daysSince = daysDiff(director.lastContact);
                  const needsFollowUp = daysSince >= 60;
                  return (
                    <div
                      key={director.id}
                      onClick={() => setSelected(director.id === selected ? null : director.id)}
                      className={`px-4 py-3.5 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors ${selected === director.id ? "bg-indigo-50 border-l-2 border-indigo-500" : ""}`}
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {director.name.split(" ").slice(0, 2).map(n => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900">{director.name}</span>
                          {director.linkedinUrl && (
                            <a href={director.linkedinUrl} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>
                              <Linkedin className="w-3.5 h-3.5 text-blue-500 hover:text-blue-700" />
                            </a>
                          )}
                        </div>
                        <div className="text-xs text-slate-500">
                          {director.role} · {director.institution}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {director.eventsCount} eventos
                          </span>
                          <span className={`flex items-center gap-1 ${needsFollowUp ? "text-red-500 font-medium" : ""}`}>
                            <Clock className="w-3 h-3" /> {daysSince}d sem contato
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {director.openOpportunities && director.openOpportunities.length > 0 && (
                          <span className="w-5 h-5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold flex items-center justify-center">
                            {director.openOpportunities.length}
                          </span>
                        )}
                        <Badge className={bu.bg}>{bu.name}</Badge>
                        <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                        <ChevronRight className="w-4 h-4 text-slate-300" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Right: Detail */}
          {selectedDirector && (
            <div className="w-80 flex-shrink-0 space-y-3">
              {/* Profile card */}
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold">
                      {selectedDirector.name.split(" ").slice(0, 2).map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{selectedDirector.name}</h3>
                      <p className="text-xs text-slate-500">{selectedDirector.role}</p>
                      <p className="text-xs text-slate-500">{selectedDirector.institution}</p>
                      <Badge className={`mt-1 ${STATUS_MAP[selectedDirector.status].className}`}>
                        {STATUS_MAP[selectedDirector.status].label}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {selectedDirector.phone}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> {selectedDirector.email}
                    </div>
                    {selectedDirector.linkedinUrl && (
                      <a href={selectedDirector.linkedinUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 text-blue-600 hover:underline">
                        <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                      </a>
                    )}
                  </div>

                  {selectedDirector.linkedinNotes && (
                    <div className="mt-3 p-2.5 bg-blue-50 rounded-lg">
                      <p className="text-xs text-blue-700 font-medium mb-0.5">Nota LinkedIn</p>
                      <p className="text-xs text-blue-600">{selectedDirector.linkedinNotes}</p>
                    </div>
                  )}

                  {/* Open Opportunities */}
                  {selectedDirector.openOpportunities && selectedDirector.openOpportunities.length > 0 && (
                    <div className="mt-4">
                      <div className="flex items-center gap-1 mb-2">
                        <TrendingUp className="w-3 h-3 text-indigo-500" />
                        <span className="text-xs font-semibold text-slate-700">Oportunidades Abertas</span>
                      </div>
                      {selectedDirector.openOpportunities.map((op, i) => (
                        <div key={i} className="text-xs text-slate-600 bg-indigo-50 rounded p-2 mb-1.5">{op}</div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Interaction Timeline */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Linha do Tempo</CardTitle>
                    <button className="text-xs text-indigo-600 hover:underline font-medium">+ Registrar</button>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {selectedDirector.interactions.map((interaction, idx) => {
                      const Icon = INTERACTION_ICONS[interaction.type] || MessageSquare;
                      return (
                        <div key={interaction.id} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-3.5 h-3.5 text-indigo-600" />
                            </div>
                            {idx < selectedDirector.interactions.length - 1 && (
                              <div className="w-px flex-1 bg-slate-200 my-1" />
                            )}
                          </div>
                          <div className="pb-3">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-slate-700">{INTERACTION_LABELS[interaction.type]}</span>
                              <span className="text-xs text-slate-400">{formatDate(interaction.date)}</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-0.5">{interaction.description}</p>
                          </div>
                        </div>
                      );
                    })}
                    {selectedDirector.interactions.length === 0 && (
                      <p className="text-xs text-slate-400 text-center py-2">Nenhuma interação registrada.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
