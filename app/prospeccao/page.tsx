"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockProspects, mockClients, mockGraphConnections } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import {
  TrendingUp, Star, MessageSquare, Mail, Linkedin, Target,
  CheckCircle2, Clock, Network, Users, Zap, ArrowRight,
} from "lucide-react";

function ScoreBar({ score }: { score: number }) {
  const color = score >= 70 ? "bg-emerald-500" : score >= 45 ? "bg-amber-400" : "bg-slate-300";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full">
        <div className={`h-1.5 rounded-full transition-all ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-xs font-bold text-slate-600 w-8 text-right">{score}</span>
    </div>
  );
}

const CHANNEL_ICONS = {
  whatsapp: MessageSquare,
  email: Mail,
  linkedin: Linkedin,
};

const CHANNEL_LABELS = {
  whatsapp: "WhatsApp",
  email: "E-mail",
  linkedin: "LinkedIn",
};

export default function ProspeccaoPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [tab, setTab] = useState<"queue" | "graph">("queue");

  const prospect = selected ? mockProspects.find(p => p.clientId === selected) : null;
  const client = prospect ? mockClients.find(c => c.id === prospect.clientId) : null;

  // Simple graph data for visualization
  const nodes = mockClients.map(c => ({ id: c.id, name: c.name.split(" ")[0], group: c.businessUnit }));
  const highPotential = mockProspects.filter(p => p.potential === "alto").length;

  return (
    <div className="flex flex-col flex-1">
      <Header title="Prospecção — Grafo de Pessoas" subtitle="Inteligência para prospecção ativa baseada em relacionamentos" />

      <div className="flex-1 p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-indigo-700">{mockProspects.length}</div>
            <div className="text-xs text-slate-500">Na Fila de Prospecção</div>
          </CardContent></Card>
          <Card className="border-emerald-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-700">{highPotential}</div>
            <div className="text-xs text-emerald-500">Alto Potencial</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-amber-600">{mockProspects.filter(p => !p.contacted).length}</div>
            <div className="text-xs text-slate-500">Não Contactados</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{mockGraphConnections.length}</div>
            <div className="text-xs text-slate-500">Conexões no Grafo</div>
          </CardContent></Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
          <button
            onClick={() => setTab("queue")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === "queue" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Fila Priorizada
          </button>
          <button
            onClick={() => setTab("graph")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === "graph" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Grafo de Conexões
          </button>
        </div>

        {tab === "queue" && (
          <div className="flex gap-5">
            {/* Queue */}
            <div className="flex-1 min-w-0 space-y-3">
              {mockProspects
                .sort((a, b) => b.score - a.score)
                .map((prospect, idx) => {
                  const ChannelIcon = CHANNEL_ICONS[prospect.suggestedChannel];
                  const potentialClasses = {
                    alto: "bg-emerald-100 text-emerald-700",
                    medio: "bg-amber-100 text-amber-700",
                    baixo: "bg-slate-100 text-slate-600",
                  };
                  return (
                    <div
                      key={prospect.clientId}
                      onClick={() => setSelected(prospect.clientId === selected ? null : prospect.clientId)}
                      className={`bg-white rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow ${selected === prospect.clientId ? "border-indigo-400 shadow-md" : ""} ${prospect.contacted ? "opacity-60" : ""}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                            {idx + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-slate-900">{prospect.clientName}</span>
                              <Badge className={potentialClasses[prospect.potential]}>
                                {prospect.potential === "alto" ? "Alto potencial" : prospect.potential === "medio" ? "Médio" : "Baixo"}
                              </Badge>
                              {prospect.contacted && (
                                <Badge className="bg-slate-100 text-slate-500">
                                  <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                                  Contactado
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-xs text-slate-500 mb-2">
                              <span>{prospect.eventsCount} evento(s)</span>
                              <span><Clock className="w-3 h-3 inline mr-0.5" />{prospect.daysSinceLastContact}d sem contato</span>
                              {prospect.lastEvent && <span>Último evento: {formatDate(prospect.lastEvent)}</span>}
                            </div>
                            <ScoreBar score={prospect.score} />
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                              prospect.suggestedChannel === "whatsapp" ? "bg-emerald-100 text-emerald-700" :
                              prospect.suggestedChannel === "email" ? "bg-blue-100 text-blue-700" :
                              "bg-sky-100 text-sky-700"
                            }`}>
                              <ChannelIcon className="w-3.5 h-3.5" />
                              {CHANNEL_LABELS[prospect.suggestedChannel]}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  );
                })}
            </div>

            {/* Detail Panel */}
            {prospect && client && (
              <div className="w-80 flex-shrink-0 space-y-3">
                <Card>
                  <CardHeader><CardTitle>Detalhes do Prospecto</CardTitle></CardHeader>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-slate-900 mb-1">{prospect.clientName}</h3>
                    <p className="text-xs text-slate-500 mb-4">{client.email}</p>

                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-slate-600 mb-1">Score de Reativação</p>
                        <ScoreBar score={prospect.score} />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-slate-400">Eventos</div>
                          <div className="font-bold text-slate-900">{prospect.eventsCount}</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-slate-400">Dias sem contato</div>
                          <div className="font-bold text-slate-900">{prospect.daysSinceLastContact}d</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Suggested Message */}
                {prospect.suggestedMessage && (
                  <Card className="border-indigo-200 bg-indigo-50">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 text-indigo-600" />
                        <span className="text-xs font-semibold text-indigo-800">Mensagem Sugerida</span>
                        <Badge className="ml-auto bg-indigo-100 text-indigo-600 text-[10px]">
                          {CHANNEL_LABELS[prospect.suggestedChannel]}
                        </Badge>
                      </div>
                      <p className="text-sm text-indigo-900 italic">"{prospect.suggestedMessage}"</p>
                      <button className="mt-3 w-full py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5" /> Usar esta mensagem
                      </button>
                    </CardContent>
                  </Card>
                )}

                <button className="w-full py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Marcar como Contactado
                </button>
              </div>
            )}
          </div>
        )}

        {tab === "graph" && (
          <Card>
            <CardHeader>
              <CardTitle>Grafo de Conexões — Overlap de Eventos e Relacionamentos</CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              {/* Visual graph representation using SVG */}
              <div className="bg-slate-950 rounded-xl p-8 relative overflow-hidden min-h-[400px]">
                {/* Background grid */}
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "radial-gradient(circle, #6470f3 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

                {/* Legend */}
                <div className="absolute top-4 right-4 bg-slate-900/80 rounded-lg p-3 text-xs space-y-1.5">
                  {[
                    { color: "bg-amber-400", label: "Angatu" },
                    { color: "bg-indigo-400", label: "GRPP" },
                    { color: "bg-emerald-400", label: "Labels" },
                    { color: "bg-blue-400", label: "Corporativo" },
                  ].map(({ color, label }) => (
                    <div key={label} className="flex items-center gap-2 text-slate-300">
                      <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
                      {label}
                    </div>
                  ))}
                </div>

                {/* Nodes */}
                <svg className="w-full h-full absolute inset-0" viewBox="0 0 800 400">
                  {/* Connections */}
                  {mockGraphConnections.map((conn, i) => {
                    const sourceNode = [
                      { id: "c1", x: 200, y: 150 },
                      { id: "c2", x: 580, y: 200 },
                      { id: "c3", x: 280, y: 250 },
                      { id: "c4", x: 150, y: 270 },
                      { id: "c5", x: 640, y: 130 },
                      { id: "c6", x: 380, y: 320 },
                      { id: "c7", x: 500, y: 100 },
                    ].find(n => n.id === conn.source);
                    const targetNode = [
                      { id: "c1", x: 200, y: 150 },
                      { id: "c2", x: 580, y: 200 },
                      { id: "c3", x: 280, y: 250 },
                      { id: "c4", x: 150, y: 270 },
                      { id: "c5", x: 640, y: 130 },
                      { id: "c6", x: 380, y: 320 },
                      { id: "c7", x: 500, y: 100 },
                    ].find(n => n.id === conn.target);
                    if (!sourceNode || !targetNode) return null;
                    return (
                      <line
                        key={i}
                        x1={sourceNode.x} y1={sourceNode.y}
                        x2={targetNode.x} y2={targetNode.y}
                        stroke={conn.type === "mesmo_evento" ? "#6470f3" : conn.type === "indicacao" ? "#10b981" : "#f59e0b"}
                        strokeWidth={conn.weight}
                        strokeOpacity={0.4}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {[
                    { id: "c1", x: 200, y: 150, name: "Ana", color: "#f59e0b", size: 18 },
                    { id: "c2", x: 580, y: 200, name: "Carlos", color: "#3b82f6", size: 22 },
                    { id: "c3", x: 280, y: 250, name: "Beatriz", color: "#6470f3", size: 16 },
                    { id: "c4", x: 150, y: 270, name: "Ricardo", color: "#f59e0b", size: 14 },
                    { id: "c5", x: 640, y: 130, name: "TechCorp", color: "#3b82f6", size: 20 },
                    { id: "c6", x: 380, y: 320, name: "Mariana", color: "#6470f3", size: 14 },
                    { id: "c7", x: 500, y: 100, name: "Felipe", color: "#3b82f6", size: 16 },
                  ].map((node) => (
                    <g key={node.id}>
                      <circle
                        cx={node.x} cy={node.y} r={node.size}
                        fill={node.color} fillOpacity={0.8}
                        stroke="white" strokeWidth={2}
                        className="cursor-pointer"
                      />
                      <text
                        x={node.x} y={node.y + node.size + 14}
                        textAnchor="middle" fill="white"
                        fontSize={11} fontWeight={500}
                      >{node.name}</text>
                    </g>
                  ))}
                </svg>

                {/* Legend for connection types */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 rounded-lg p-3 text-xs space-y-1.5">
                  {[
                    { color: "bg-indigo-500", label: "Mesmo Evento" },
                    { color: "bg-emerald-500", label: "Indicação" },
                    { color: "bg-amber-500", label: "Mesmo Diretor" },
                  ].map(({ color, label }) => (
                    <div key={label} className="flex items-center gap-2 text-slate-300">
                      <div className={`w-4 h-0.5 ${color}`} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4 text-center text-sm">
                {[
                  { value: mockGraphConnections.filter(c => c.type === "mesmo_evento").length, label: "Overlaps de Eventos", color: "text-indigo-600" },
                  { value: mockGraphConnections.filter(c => c.type === "indicacao").length, label: "Indicações", color: "text-emerald-600" },
                  { value: mockGraphConnections.filter(c => c.type === "mesmo_diretor").length, label: "Mesmo Diretor", color: "text-amber-600" },
                ].map(({ value, label, color }) => (
                  <div key={label}>
                    <div className={`text-2xl font-bold ${color}`}>{value}</div>
                    <div className="text-xs text-slate-500">{label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
