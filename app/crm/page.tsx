"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockClients, mockEvents } from "@/lib/mock-data";
import { BUSINESS_UNITS, type BusinessUnit, type RelationshipStatus, type ClientType } from "@/lib/types";
import { formatDate, formatCurrency } from "@/lib/utils";
import {
  Search, Filter, Plus, User, Building2, GraduationCap, Users, ChevronRight,
  Tag, Phone, Mail, Clock, Star,
} from "lucide-react";

const STATUS_LABELS: Record<RelationshipStatus, { label: string; className: string }> = {
  ativo: { label: "Ativo", className: "bg-emerald-100 text-emerald-700" },
  inativo: { label: "Inativo", className: "bg-slate-100 text-slate-600" },
  prospecto: { label: "Prospecto", className: "bg-amber-100 text-amber-700" },
  ex_cliente: { label: "Ex-cliente", className: "bg-red-100 text-red-600" },
};

const TYPE_ICONS: Record<ClientType, React.ElementType> = {
  formando: GraduationCap,
  responsavel: User,
  diretor: Star,
  empresa: Building2,
};

const TYPE_LABELS: Record<ClientType, string> = {
  formando: "Formando",
  responsavel: "Responsável",
  diretor: "Diretor",
  empresa: "Empresa",
};

export default function CRMPage() {
  const [search, setSearch] = useState("");
  const [filterBU, setFilterBU] = useState<BusinessUnit | "all">("all");
  const [filterStatus, setFilterStatus] = useState<RelationshipStatus | "all">("all");
  const [filterType, setFilterType] = useState<ClientType | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = mockClients.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    const matchBU = filterBU === "all" || c.businessUnit === filterBU;
    const matchStatus = filterStatus === "all" || c.status === filterStatus;
    const matchType = filterType === "all" || c.type === filterType;
    return matchSearch && matchBU && matchStatus && matchType;
  });

  const selectedClient = selected ? mockClients.find((c) => c.id === selected) : null;
  const clientEvents = selectedClient
    ? mockEvents.filter((e) => selectedClient.eventIds.includes(e.id))
    : [];

  const stats = {
    total: mockClients.length,
    ativos: mockClients.filter((c) => c.status === "ativo").length,
    prospectos: mockClients.filter((c) => c.status === "prospecto").length,
    exClientes: mockClients.filter((c) => c.status === "ex_cliente").length,
  };

  return (
    <div className="flex flex-col flex-1">
      <Header title="CRM — Base de Clientes" subtitle="Cadastro e histórico completo de clientes" />

      <div className="flex-1 p-6 space-y-5">
        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total", value: stats.total, color: "text-slate-900", bg: "bg-slate-100" },
            { label: "Ativos", value: stats.ativos, color: "text-emerald-700", bg: "bg-emerald-50" },
            { label: "Prospectos", value: stats.prospectos, color: "text-amber-700", bg: "bg-amber-50" },
            { label: "Ex-clientes", value: stats.exClientes, color: "text-red-600", bg: "bg-red-50" },
          ].map(({ label, value, color, bg }) => (
            <Card key={label}>
              <CardContent className="p-4">
                <div className={`text-2xl font-bold ${color}`}>{value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-5">
          {/* Left: List */}
          <div className="flex-1 min-w-0 space-y-3">
            {/* Search & Filters */}
            <Card>
              <CardContent className="p-3">
                <div className="flex flex-wrap gap-2">
                  <div className="relative flex-1 min-w-48">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Buscar por nome, e-mail ou telefone..."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                    />
                  </div>
                  <select
                    value={filterBU}
                    onChange={(e) => setFilterBU(e.target.value as BusinessUnit | "all")}
                    className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none bg-white"
                  >
                    <option value="all">Todas as UNs</option>
                    {Object.entries(BUSINESS_UNITS).map(([k, v]) => (
                      <option key={k} value={k}>{v.name}</option>
                    ))}
                  </select>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as RelationshipStatus | "all")}
                    className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none bg-white"
                  >
                    <option value="all">Todos os status</option>
                    {Object.entries(STATUS_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as ClientType | "all")}
                    className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none bg-white"
                  >
                    <option value="all">Todos os tipos</option>
                    {Object.entries(TYPE_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                  <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                    <Plus className="w-4 h-4" /> Novo Cliente
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Client List */}
            <Card>
              <div className="divide-y divide-slate-100">
                <div className="px-4 py-2.5 bg-slate-50 grid grid-cols-[1fr_auto_auto_auto] gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  <span>Cliente</span>
                  <span>Unidade</span>
                  <span>Status</span>
                  <span></span>
                </div>
                {filtered.length === 0 && (
                  <div className="p-8 text-center text-slate-400 text-sm">Nenhum cliente encontrado.</div>
                )}
                {filtered.map((client) => {
                  const TypeIcon = TYPE_ICONS[client.type];
                  const bu = BUSINESS_UNITS[client.businessUnit];
                  const statusInfo = STATUS_LABELS[client.status];
                  return (
                    <div
                      key={client.id}
                      onClick={() => setSelected(client.id === selected ? null : client.id)}
                      className={`px-4 py-3 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors ${selected === client.id ? "bg-indigo-50 border-l-2 border-indigo-500" : ""}`}
                    >
                      <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                        <TypeIcon className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-900">{client.name}</span>
                          {client.tags.map((tag) => (
                            <Badge key={tag} className="bg-indigo-50 text-indigo-600 text-[10px] px-1.5 py-0">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {TYPE_LABELS[client.type]} · {client.email}
                          {client.hasUniversityOrigin && (
                            <span className="ml-2 text-indigo-500">· Origem Universitária</span>
                          )}
                        </div>
                      </div>
                      <Badge className={bu.bg}>{bu.name}</Badge>
                      <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                      <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0" />
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Right: Detail Panel */}
          {selectedClient && (
            <div className="w-80 flex-shrink-0 space-y-3">
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                      {(() => { const I = TYPE_ICONS[selectedClient.type]; return <I className="w-6 h-6 text-indigo-600" />; })()}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{selectedClient.name}</h3>
                      <p className="text-xs text-slate-500">{TYPE_LABELS[selectedClient.type]}</p>
                      <Badge className={`mt-1 ${STATUS_LABELS[selectedClient.status].className}`}>
                        {STATUS_LABELS[selectedClient.status].label}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {selectedClient.phone}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> {selectedClient.email}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      Último contato: {selectedClient.lastContact ? formatDate(selectedClient.lastContact) : "—"}
                    </div>
                    {selectedClient.cpf && (
                      <div className="text-xs text-slate-500">CPF: {selectedClient.cpf}</div>
                    )}
                    {selectedClient.cnpj && (
                      <div className="text-xs text-slate-500">CNPJ: {selectedClient.cnpj}</div>
                    )}
                    {selectedClient.score !== undefined && (
                      <div className="flex items-center gap-2">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs text-slate-600">Score de reativação: <strong>{selectedClient.score}</strong>/100</span>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  {selectedClient.tags.length > 0 && (
                    <div className="mt-4">
                      <div className="flex items-center gap-1 mb-2">
                        <Tag className="w-3 h-3 text-slate-400" />
                        <span className="text-xs font-medium text-slate-500">Tags</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {selectedClient.tags.map((tag) => (
                          <Badge key={tag} className="bg-indigo-50 text-indigo-600 text-xs">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Events History */}
              <Card>
                <CardHeader>
                  <CardTitle>Histórico de Eventos</CardTitle>
                </CardHeader>
                <CardContent className="p-3">
                  {clientEvents.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">Nenhum evento registrado.</p>
                  ) : (
                    <div className="space-y-2">
                      {clientEvents.map((event) => (
                        <div key={event.id} className="p-3 bg-slate-50 rounded-lg">
                          <div className="text-sm font-medium text-slate-900">{event.name}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {formatDate(event.date)} · {event.venue}
                          </div>
                          {event.revenue > 0 && (
                            <div className="text-xs text-emerald-600 mt-0.5">
                              Receita: {formatCurrency(event.revenue)}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Notes */}
              {selectedClient.notes && (
                <Card>
                  <CardHeader><CardTitle>Notas</CardTitle></CardHeader>
                  <CardContent className="p-4">
                    <p className="text-sm text-slate-600">{selectedClient.notes}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
