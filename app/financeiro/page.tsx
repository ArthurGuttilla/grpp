"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockInvoices, mockServiceOrders, dashboardSummary } from "@/lib/mock-data";
import { BUSINESS_UNITS } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  FileText, Plus, CheckCircle2, XCircle, Clock, AlertTriangle,
  TrendingUp, Download, Eye, ArrowRight, Zap,
} from "lucide-react";
import type { NFStatus, BusinessUnit } from "@/lib/types";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const NF_STATUS_MAP: Record<NFStatus, { label: string; className: string }> = {
  rascunho: { label: "Rascunho", className: "bg-slate-100 text-slate-600" },
  pendente: { label: "Pendente", className: "bg-amber-100 text-amber-700" },
  emitida: { label: "Emitida", className: "bg-emerald-100 text-emerald-700" },
  cancelada: { label: "Cancelada", className: "bg-red-100 text-red-600" },
  rejeitada: { label: "Rejeitada", className: "bg-red-100 text-red-700" },
};

const OS_STATUS_MAP = {
  rascunho: { label: "Rascunho", className: "bg-slate-100 text-slate-600" },
  aprovada: { label: "Aprovada", className: "bg-blue-100 text-blue-700" },
  nf_emitida: { label: "NF Emitida", className: "bg-emerald-100 text-emerald-700" },
  recebida: { label: "Recebida", className: "bg-indigo-100 text-indigo-700" },
  cancelada: { label: "Cancelada", className: "bg-red-100 text-red-600" },
};

const PIE_COLORS = ["#f59e0b", "#6470f3", "#10b981", "#3b82f6"];

export default function FinanceiroPage() {
  const [tab, setTab] = useState<"dashboard" | "nf" | "os">("dashboard");
  const [filterBU, setFilterBU] = useState<BusinessUnit | "all">("all");

  const totalFaturado = mockInvoices
    .filter(i => i.status === "emitida")
    .reduce((s, i) => s + i.totalValue, 0);
  const totalPendente = mockInvoices
    .filter(i => i.status === "pendente" || i.status === "rascunho")
    .reduce((s, i) => s + i.totalValue, 0);

  const filteredNFs = mockInvoices.filter(nf =>
    filterBU === "all" || nf.businessUnit === filterBU
  );

  const filteredOS = mockServiceOrders.filter(os =>
    filterBU === "all" || os.businessUnit === filterBU
  );

  return (
    <div className="flex flex-col flex-1">
      <Header title="Módulo Financeiro" subtitle="Automação fiscal e visão gerencial de faturamento" />

      <div className="flex-1 p-6 space-y-5">
        {/* KPIs */}
        <div className="grid grid-cols-4 gap-4">
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-700">{formatCurrency(totalFaturado)}</div>
            <div className="text-xs text-slate-500">Total Faturado (NF Emitida)</div>
          </CardContent></Card>
          <Card className="border-amber-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-amber-600">{formatCurrency(totalPendente)}</div>
            <div className="text-xs text-amber-500">Pendente de Emissão</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-indigo-700">{mockInvoices.filter(i => i.status === "emitida").length}</div>
            <div className="text-xs text-slate-500">NFs Emitidas</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-slate-700">{mockServiceOrders.filter(os => os.status === "aprovada").length}</div>
            <div className="text-xs text-slate-500">OS Aguardando NF</div>
          </CardContent></Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
          {(["dashboard", "nf", "os"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              {t === "dashboard" ? "Dashboard" : t === "nf" ? "Notas Fiscais" : "Ordens de Serviço"}
            </button>
          ))}
        </div>

        {tab === "dashboard" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue by BU */}
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle>Receita por Unidade de Negócio</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={dashboardSummary.revenueByUnit}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="unit" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v: number) => formatCurrency(v)} />
                    <Bar dataKey="value" name="Receita" radius={[4, 4, 0, 0]}>
                      {dashboardSummary.revenueByUnit.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Pie + Integration */}
            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle>Distribuição por UN</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={140}>
                    <PieChart>
                      <Pie
                        data={dashboardSummary.revenueByUnit.filter(r => r.value > 0)}
                        dataKey="value" nameKey="unit"
                        cx="50%" cy="50%" innerRadius={35} outerRadius={55}
                      >
                        {dashboardSummary.revenueByUnit.filter(r => r.value > 0).map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: number) => formatCurrency(v)} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1 mt-2">
                    {dashboardSummary.revenueByUnit.filter(r => r.value > 0).map((item, i) => (
                      <div key={item.unit} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                          <span className="text-slate-600">{item.unit}</span>
                        </div>
                        <span className="font-semibold">{formatCurrency(item.value)}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Kamino Integration */}
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                      <Zap className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-blue-900">Integração Kamino</span>
                  </div>
                  <p className="text-xs text-blue-700 mb-3">
                    Conciliação automática e relatórios gerenciais via API Kamino.
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-1 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700">
                      Sincronizar
                    </button>
                    <button className="flex-1 py-1.5 bg-white text-blue-700 text-xs font-medium rounded-lg border border-blue-200 hover:bg-blue-50">
                      Exportar
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {tab === "nf" && (
          <>
            <div className="flex items-center gap-2">
              <select
                value={filterBU}
                onChange={(e) => setFilterBU(e.target.value as BusinessUnit | "all")}
                className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
              >
                <option value="all">Todas as UNs</option>
                {Object.entries(BUSINESS_UNITS).map(([k, v]) => (
                  <option key={k} value={k}>{v.name}</option>
                ))}
              </select>
              <div className="flex-1" />
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                <Plus className="w-4 h-4" /> Emitir NF
              </button>
            </div>
            <Card>
              <div className="divide-y divide-slate-100">
                <div className="px-5 py-2.5 bg-slate-50 grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  <span>Tipo</span>
                  <span>Cliente / Evento</span>
                  <span>Unidade</span>
                  <span className="text-right">Valor</span>
                  <span>Status</span>
                  <span>Ações</span>
                </div>
                {filteredNFs.map((nf) => {
                  const bu = BUSINESS_UNITS[nf.businessUnit];
                  const statusInfo = NF_STATUS_MAP[nf.status];
                  return (
                    <div key={nf.id} className="px-5 py-4 grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 items-center">
                      <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{nf.type}</span>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{nf.clientName}</div>
                        <div className="text-xs text-slate-500">
                          {nf.eventName && <span>{nf.eventName} · </span>}
                          {nf.status !== "rascunho" && nf.status !== "pendente" ? `NF ${nf.number}` : `Emitida: ${formatDate(nf.issueDate)}`}
                        </div>
                      </div>
                      <Badge className={bu.bg}>{bu.name}</Badge>
                      <div className="text-right">
                        <div className="text-sm font-bold text-slate-900">{formatCurrency(nf.totalValue)}</div>
                        <div className="text-xs text-red-500">ISS: {formatCurrency(nf.tax)}</div>
                      </div>
                      <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                      <div className="flex gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                        {(nf.status === "pendente" || nf.status === "rascunho") && (
                          <button className="px-2.5 py-1 text-xs bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                            Emitir
                          </button>
                        )}
                        {nf.status === "emitida" && (
                          <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </>
        )}

        {tab === "os" && (
          <>
            <div className="flex items-center gap-2">
              <select
                value={filterBU}
                onChange={(e) => setFilterBU(e.target.value as BusinessUnit | "all")}
                className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
              >
                <option value="all">Todas as UNs</option>
                {Object.entries(BUSINESS_UNITS).map(([k, v]) => (
                  <option key={k} value={k}>{v.name}</option>
                ))}
              </select>
              <div className="flex-1" />
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                <Plus className="w-4 h-4" /> Nova OS
              </button>
            </div>
            <Card>
              <div className="divide-y divide-slate-100">
                {filteredOS.map((os) => {
                  const bu = BUSINESS_UNITS[os.businessUnit];
                  const statusInfo = OS_STATUS_MAP[os.status];
                  return (
                    <div key={os.id} className="px-5 py-4 flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-slate-400">{os.number}</span>
                          <span className="text-sm font-semibold text-slate-900">{os.eventName}</span>
                          <Badge className={bu.bg}>{bu.name}</Badge>
                          <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                        </div>
                        <div className="text-xs text-slate-500">
                          {os.clientName} · Criada em {formatDate(os.createdAt)}
                          {os.approvedAt && <span> · Aprovada em {formatDate(os.approvedAt)}</span>}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-slate-900">{formatCurrency(os.totalValue)}</div>
                      </div>
                      <div className="flex gap-2">
                        {os.status === "rascunho" && (
                          <button className="px-3 py-1.5 text-xs bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                            Aprovar
                          </button>
                        )}
                        {os.status === "aprovada" && (
                          <button className="px-3 py-1.5 text-xs bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5" /> Emitir NF
                          </button>
                        )}
                        {os.status === "nf_emitida" && (
                          <button className="px-3 py-1.5 text-xs bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 flex items-center gap-1">
                            <ArrowRight className="w-3.5 h-3.5" /> Ver NF
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
