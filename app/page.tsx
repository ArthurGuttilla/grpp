"use client";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  dashboardSummary, mockEvents, mockInventory, mockTickets, mockInvoices,
} from "@/lib/mock-data";
import { BUSINESS_UNITS, EVENT_STATUS } from "@/lib/types";
import { formatCurrency, formatDate, daysUntil } from "@/lib/utils";
import {
  TrendingUp, TrendingDown, Calendar, AlertTriangle, Package, FileText,
  Headphones, Zap, ArrowRight, Clock, CheckCircle2, XCircle,
} from "lucide-react";
import Link from "next/link";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

function KpiCard({
  label, value, sub, icon: Icon, iconBg, change,
}: {
  label: string; value: string; sub?: string;
  icon: React.ElementType; iconBg: string; change?: number;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium mb-1">{label}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
            {sub && <p className="text-xs text-slate-500 mt-0.5">{sub}</p>}
            {change !== undefined && (
              <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${change >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                {change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(change)}% vs. mês anterior
              </div>
            )}
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AlertItem({
  icon: Icon, color, title, description, href, urgent,
}: {
  icon: React.ElementType; color: string; title: string; description: string; href: string; urgent?: boolean;
}) {
  return (
    <Link href={href} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-slate-900">{title}</p>
          {urgent && <span className="w-1.5 h-1.5 rounded-full bg-red-500 pulse-dot" />}
        </div>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0 mt-0.5" />
    </Link>
  );
}

export default function DashboardPage() {
  const upcomingEvents = mockEvents
    .filter((e) => ["prospeccao", "proposta", "contratado", "planejamento", "execucao"].includes(e.status))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const lowStockItems = mockInventory.filter((i) => i.currentStock <= i.minimumStock);
  const expiringItems = mockInventory.filter((i) => i.expiryDate && daysUntil(i.expiryDate) <= 45);
  const openTickets = mockTickets.filter((t) => t.status !== "resolvido");
  const pendingNFs = mockInvoices.filter((i) => i.status === "pendente" || i.status === "rascunho");

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Command Center"
        subtitle="Visão consolidada da operação GRPP — 10 de março de 2025"
      />

      <div className="flex-1 p-6 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            label="Receita no Período"
            value={formatCurrency(dashboardSummary.totalRevenueMTD)}
            sub="Jan–Mar 2025"
            icon={TrendingUp}
            iconBg="bg-indigo-50 text-indigo-600"
            change={dashboardSummary.revenueChangePercent}
          />
          <KpiCard
            label="Eventos Ativos"
            value={String(dashboardSummary.activeEvents)}
            sub="em produção ou planejamento"
            icon={Calendar}
            iconBg="bg-emerald-50 text-emerald-600"
          />
          <KpiCard
            label="Tickets de CS Abertos"
            value={String(openTickets.length)}
            sub={`${dashboardSummary.overdueTickets} com SLA vencido`}
            icon={Headphones}
            iconBg="bg-amber-50 text-amber-600"
          />
          <KpiCard
            label="NFs Pendentes"
            value={String(pendingNFs.length)}
            sub="aguardando emissão"
            icon={FileText}
            iconBg="bg-blue-50 text-blue-600"
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Receita por Unidade de Negócio</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={dashboardSummary.monthlyRevenue} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Legend iconType="circle" iconSize={8} />
                  <Bar dataKey="angatu" name="Angatu" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="grpp" name="GRPP" fill="#6470f3" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="labels" name="Labels" fill="#10b981" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="corporativo" name="Corporativo" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Alertas Críticos</CardTitle>
                <span className="w-5 h-5 bg-red-100 text-red-600 rounded-full text-xs font-bold flex items-center justify-center">
                  {lowStockItems.length + expiringItems.length + openTickets.filter(t => t.priority === "alta").length + pendingNFs.length}
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-3 space-y-0.5">
              {lowStockItems.slice(0, 2).map((item) => (
                <AlertItem key={item.id} icon={Package} color="bg-red-50 text-red-500"
                  title={`Estoque Crítico: ${item.name.split(" ").slice(0, 3).join(" ")}`}
                  description={`${item.currentStock} ${item.unit} (mín. ${item.minimumStock})`}
                  href="/estoque" urgent />
              ))}
              {expiringItems.slice(0, 1).map((item) => (
                <AlertItem key={item.id} icon={AlertTriangle} color="bg-amber-50 text-amber-500"
                  title={`Vencimento Próximo`}
                  description={`${item.name.split(" ").slice(0, 3).join(" ")} vence em ${daysUntil(item.expiryDate!)}d`}
                  href="/estoque" />
              ))}
              {openTickets.filter(t => t.priority === "alta").slice(0, 1).map((t) => (
                <AlertItem key={t.id} icon={Headphones} color="bg-orange-50 text-orange-500"
                  title={`Ticket Urgente: ${t.protocol}`}
                  description={t.subject.slice(0, 45) + "..."}
                  href="/atendimento" urgent />
              ))}
              {pendingNFs.map((nf) => (
                <AlertItem key={nf.id} icon={FileText} color="bg-blue-50 text-blue-500"
                  title={`NF Pendente — ${nf.eventName}`}
                  description={`${formatCurrency(nf.totalValue)} aguardando emissão`}
                  href="/financeiro" />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Events Timeline */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Próximos Eventos — Linha do Tempo</CardTitle>
              <Link href="/eventos" className="text-xs text-indigo-600 hover:underline font-medium flex items-center gap-1">
                Ver todos <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {upcomingEvents.map((event) => {
                const days = daysUntil(event.date);
                const bu = BUSINESS_UNITS[event.businessUnit];
                const status = EVENT_STATUS[event.status];
                const completedTasks = event.tasks.filter(t => t.done).length;
                return (
                  <div key={event.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors">
                    <div className="w-14 text-center flex-shrink-0">
                      <div className={`text-xs font-bold ${days <= 30 ? "text-red-500" : days <= 60 ? "text-amber-500" : "text-slate-500"}`}>
                        {days}d
                      </div>
                      <div className="text-[10px] text-slate-400">{formatDate(event.date)}</div>
                    </div>
                    <div className="w-px h-10 bg-slate-200 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-medium text-slate-900 truncate">{event.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{event.venue}</span>
                        <span>·</span>
                        <span>{event.confirmedGuests.toLocaleString("pt-BR")} confirmados / {event.expectedGuests.toLocaleString("pt-BR")} esperados</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge className={bu.bg}>{bu.name}</Badge>
                      <Badge className={status.bg}>{status.label}</Badge>
                      {event.tasks.length > 0 && (
                        <span className="text-xs text-slate-500 hidden lg:block">
                          {completedTasks}/{event.tasks.length} tarefas
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: "/eventos", label: "Novo Evento", icon: Calendar, color: "from-indigo-500 to-indigo-600" },
            { href: "/crm", label: "Novo Cliente", icon: Zap, color: "from-emerald-500 to-emerald-600" },
            { href: "/estoque", label: "Registrar Saída", icon: Package, color: "from-amber-500 to-amber-600" },
            { href: "/financeiro", label: "Emitir NF", icon: FileText, color: "from-blue-500 to-blue-600" },
          ].map(({ href, label, icon: Icon, color }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r ${color} text-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all`}
            >
              <Icon className="w-5 h-5 opacity-90" />
              <span className="text-sm font-semibold">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
