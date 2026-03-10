"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockTickets } from "@/lib/mock-data";
import { BUSINESS_UNITS } from "@/lib/types";
import { formatDatetime } from "@/lib/utils";
import {
  MessageSquare, Mail, Instagram, Phone, Bot, Clock, Send,
  AlertCircle, CheckCircle2, ArrowUpRight, Headphones, Filter,
} from "lucide-react";
import type { Ticket, TicketStatus, TicketCategory, TicketChannel } from "@/lib/types";

const STATUS_MAP: Record<TicketStatus, { label: string; className: string }> = {
  aberto: { label: "Aberto", className: "bg-red-100 text-red-700" },
  em_atendimento: { label: "Em Atendimento", className: "bg-blue-100 text-blue-700" },
  aguardando_cliente: { label: "Aguardando", className: "bg-amber-100 text-amber-700" },
  resolvido: { label: "Resolvido", className: "bg-emerald-100 text-emerald-700" },
  escalado: { label: "Escalado", className: "bg-purple-100 text-purple-700" },
};

const CATEGORY_LABELS: Record<TicketCategory, string> = {
  ingresso: "Ingresso",
  pagamento: "Pagamento",
  data_evento: "Data do Evento",
  logistica: "Logística",
  dress_code: "Dress Code",
  buffet: "Buffet/Open Bar",
  reclamacao: "Reclamação",
  outros: "Outros",
};

const CHANNEL_ICONS: Record<TicketChannel, React.ElementType> = {
  whatsapp: MessageSquare,
  email: Mail,
  instagram: Instagram,
  telefone: Phone,
};

const PRIORITY_CLASSES = {
  alta: "text-red-600 bg-red-50",
  media: "text-amber-600 bg-amber-50",
  baixa: "text-slate-500 bg-slate-50",
};

const FAQ_FLOWS = [
  { question: "Quando é minha formatura?", answer: "Verifica data do evento no sistema e responde automaticamente." },
  { question: "Como compro meu ingresso?", answer: "Direciona para link da Zig com instruções de compra." },
  { question: "Posso transferir meu ingresso?", answer: "Explica política de transferência (até 48h antes) e solicita dados." },
  { question: "Qual o dress code?", answer: "Busca informações do evento e responde com dress code configurado." },
  { question: "Como funciona o buffet / open bar?", answer: "Descreve o cardápio e serviços incluídos no evento." },
];

export default function AtendimentoPage() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<TicketStatus | "all">("all");
  const [message, setMessage] = useState("");
  const [tab, setTab] = useState<"tickets" | "chatbot">("tickets");

  const filtered = mockTickets.filter((t) =>
    filterStatus === "all" || t.status === filterStatus
  );

  const ticket = selectedTicket ? mockTickets.find((t) => t.id === selectedTicket) : null;

  const stats = {
    abertos: mockTickets.filter(t => t.status === "aberto").length,
    emAtendimento: mockTickets.filter(t => t.status === "em_atendimento").length,
    escalados: mockTickets.filter(t => t.status === "escalado").length,
    resolvidos: mockTickets.filter(t => t.status === "resolvido").length,
  };

  return (
    <div className="flex flex-col flex-1">
      <Header title="Atendimento (CS/CX)" subtitle="Fila centralizada de tickets — Foco Angatu" />

      <div className="flex-1 p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="border-red-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">{stats.abertos}</div>
            <div className="text-xs text-red-500">Abertos</div>
          </CardContent></Card>
          <Card className="border-blue-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{stats.emAtendimento}</div>
            <div className="text-xs text-blue-500">Em Atendimento</div>
          </CardContent></Card>
          <Card className="border-purple-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">{stats.escalados}</div>
            <div className="text-xs text-purple-500">Escalados</div>
          </CardContent></Card>
          <Card className="border-emerald-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">{stats.resolvidos}</div>
            <div className="text-xs text-emerald-500">Resolvidos Hoje</div>
          </CardContent></Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
          <button
            onClick={() => setTab("tickets")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === "tickets" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Fila de Tickets
          </button>
          <button
            onClick={() => setTab("chatbot")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === "chatbot" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Chatbot — Fluxos FAQ
          </button>
        </div>

        {tab === "tickets" && (
          <div className="flex gap-5">
            {/* Ticket List */}
            <div className="w-96 flex-shrink-0 space-y-3">
              <div className="flex items-center gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as TicketStatus | "all")}
                  className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
                >
                  <option value="all">Todos os tickets</option>
                  {Object.entries(STATUS_MAP).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                {filtered.map((t) => {
                  const ChannelIcon = CHANNEL_ICONS[t.channel];
                  const statusInfo = STATUS_MAP[t.status];
                  const bu = BUSINESS_UNITS[t.businessUnit];
                  const isOverdue = t.status !== "resolvido" && (
                    (Date.now() - new Date(t.updatedAt).getTime()) / 60000 > t.slaMinutes
                  );
                  return (
                    <div
                      key={t.id}
                      onClick={() => setSelectedTicket(t.id === selectedTicket ? null : t.id)}
                      className={`bg-white rounded-xl border p-3.5 cursor-pointer hover:shadow-md transition-shadow ${selectedTicket === t.id ? "border-indigo-400 shadow-md" : isOverdue ? "border-red-200" : "border-slate-200"}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <ChannelIcon className="w-4 h-4 text-slate-400" />
                          <span className="text-xs font-mono text-slate-500">{t.protocol}</span>
                          {isOverdue && <AlertCircle className="w-3.5 h-3.5 text-red-500" />}
                        </div>
                        <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                      </div>
                      <p className="text-sm font-medium text-slate-900 mb-1">{t.clientName}</p>
                      <p className="text-xs text-slate-600 mb-2 line-clamp-2">{t.subject}</p>
                      <div className="flex items-center gap-2">
                        <Badge className={bu.bg}>{bu.name}</Badge>
                        <Badge className={`text-xs ${PRIORITY_CLASSES[t.priority]}`}>
                          {t.priority === "alta" ? "Urgente" : t.priority === "media" ? "Normal" : "Baixa"}
                        </Badge>
                        <span className="ml-auto text-xs text-slate-400">{formatDatetime(t.createdAt)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Ticket Detail / Chat */}
            {ticket ? (
              <div className="flex-1 min-w-0">
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{ticket.subject}</CardTitle>
                        <p className="text-xs text-slate-500 mt-1">
                          {ticket.clientName} · {ticket.protocol} · {CATEGORY_LABELS[ticket.category]}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={STATUS_MAP[ticket.status].className}>{STATUS_MAP[ticket.status].label}</Badge>
                        <button className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700">
                          Resolver
                        </button>
                        <button className="px-3 py-1.5 bg-purple-100 text-purple-700 text-xs font-medium rounded-lg hover:bg-purple-200">
                          <ArrowUpRight className="w-3.5 h-3.5 inline mr-1" />Escalar
                        </button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col p-0">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-5 space-y-3">
                      {ticket.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex gap-3 ${msg.isInternal ? "opacity-70" : ""} ${!msg.isBot && !msg.isInternal ? "flex-row-reverse" : ""}`}
                        >
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${msg.isBot ? "bg-indigo-100" : msg.isInternal ? "bg-amber-100" : "bg-slate-200"}`}>
                            {msg.isBot ? <Bot className="w-4 h-4 text-indigo-600" /> : <Headphones className="w-4 h-4 text-slate-500" />}
                          </div>
                          <div className={`max-w-[75%] ${!msg.isBot && !msg.isInternal ? "items-end" : ""}`}>
                            <div className={`text-[10px] mb-1 text-slate-400 ${!msg.isBot && !msg.isInternal ? "text-right" : ""}`}>
                              {msg.isInternal && "🔒 "}{msg.author} · {formatDatetime(msg.createdAt)}
                            </div>
                            <div className={`rounded-xl px-3.5 py-2.5 text-sm ${
                              msg.isBot ? "bg-indigo-50 text-indigo-900" :
                              msg.isInternal ? "bg-amber-50 text-amber-900 border border-amber-200 border-dashed" :
                              "bg-slate-100 text-slate-900"
                            }`}>
                              {msg.content}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Reply */}
                    <div className="p-4 border-t border-slate-200">
                      <div className="flex gap-2">
                        <input
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Digite sua resposta..."
                          className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                        />
                        <button className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
                Selecione um ticket para ver os detalhes
              </div>
            )}
          </div>
        )}

        {tab === "chatbot" && (
          <div className="grid grid-cols-2 gap-6">
            {/* FAQ Flows */}
            <Card>
              <CardHeader><CardTitle>Fluxos FAQ Configurados</CardTitle></CardHeader>
              <CardContent className="p-4 space-y-3">
                {FAQ_FLOWS.map((flow, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start gap-2 mb-2">
                      <MessageSquare className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-slate-900">"{flow.question}"</span>
                    </div>
                    <div className="flex items-start gap-2 pl-6">
                      <Bot className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-600">{flow.answer}</span>
                    </div>
                  </div>
                ))}
                <button className="w-full mt-2 py-2.5 border-2 border-dashed border-slate-200 text-sm text-slate-500 rounded-lg hover:border-indigo-300 hover:text-indigo-600 transition-colors">
                  + Adicionar Fluxo FAQ
                </button>
              </CardContent>
            </Card>

            {/* Chatbot Stats */}
            <Card>
              <CardHeader><CardTitle>Desempenho do Chatbot</CardTitle></CardHeader>
              <CardContent className="p-4 space-y-4">
                {[
                  { label: "Taxa de resolução automática", value: "67%", icon: CheckCircle2, color: "text-emerald-600" },
                  { label: "Tickets triados hoje", value: "12", icon: Bot, color: "text-indigo-600" },
                  { label: "Escaladas para humano", value: "4", icon: ArrowUpRight, color: "text-amber-600" },
                  { label: "Tempo médio de resposta bot", value: "< 5s", icon: Clock, color: "text-blue-600" },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <Icon className={`w-5 h-5 ${color}`} />
                    <div className="flex-1">
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className={`text-lg font-bold ${color}`}>{value}</p>
                    </div>
                  </div>
                ))}

                {/* SLA config */}
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-700 mb-3">SLA por Categoria</p>
                  {[
                    { cat: "Dúvida sobre evento", sla: "2h" },
                    { cat: "Ingresso / Pagamento", sla: "1h" },
                    { cat: "Reclamação", sla: "30min" },
                    { cat: "Outros", sla: "4h" },
                  ].map(({ cat, sla }) => (
                    <div key={cat} className="flex justify-between text-xs py-1.5 border-b border-slate-50">
                      <span className="text-slate-600">{cat}</span>
                      <span className="font-semibold text-indigo-700">{sla}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
