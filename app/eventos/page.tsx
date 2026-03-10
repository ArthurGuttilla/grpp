"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockEvents, mockDirectors } from "@/lib/mock-data";
import { BUSINESS_UNITS, EVENT_STATUS, type EventStatus, type BusinessUnit } from "@/lib/types";
import { formatDate, formatCurrency, daysUntil } from "@/lib/utils";
import {
  Plus, MapPin, Users, TrendingUp, Calendar, ChevronRight,
  CheckCircle2, Circle, AlertCircle, BarChart3, Zap,
} from "lucide-react";

const LIFECYCLE_STEPS: EventStatus[] = ["prospeccao", "proposta", "contratado", "planejamento", "execucao", "pos_evento", "fechado"];

function LifecyclePipeline({ status }: { status: EventStatus }) {
  const currentIdx = LIFECYCLE_STEPS.indexOf(status);
  return (
    <div className="flex items-center gap-1">
      {LIFECYCLE_STEPS.map((step, idx) => {
        const stepInfo = EVENT_STATUS[step];
        const done = idx < currentIdx;
        const current = idx === currentIdx;
        return (
          <div key={step} className="flex items-center gap-1">
            <div className={`h-1.5 w-8 rounded-full transition-colors ${done ? "bg-indigo-500" : current ? "bg-indigo-300" : "bg-slate-200"}`} />
          </div>
        );
      })}
      <span className={`text-xs font-medium ml-1 ${EVENT_STATUS[status].bg} px-2 py-0.5 rounded`}>
        {EVENT_STATUS[status].label}
      </span>
    </div>
  );
}

export default function EventosPage() {
  const [filterStatus, setFilterStatus] = useState<EventStatus | "all">("all");
  const [filterBU, setFilterBU] = useState<BusinessUnit | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "kanban">("list");

  const filtered = mockEvents.filter((e) => {
    const matchStatus = filterStatus === "all" || e.status === filterStatus;
    const matchBU = filterBU === "all" || e.businessUnit === filterBU;
    return matchStatus && matchBU;
  });

  const selectedEvent = selected ? mockEvents.find((e) => e.id === selected) : null;
  const director = selectedEvent?.directorId ? mockDirectors.find(d => d.id === selectedEvent.directorId) : null;

  // Kanban columns
  const kanbanCols: EventStatus[] = ["prospeccao", "proposta", "contratado", "planejamento", "execucao"];

  const totalRevenue = mockEvents.reduce((s, e) => s + e.revenue, 0);
  const activeEvents = mockEvents.filter(e => !["fechado", "cancelado"].includes(e.status)).length;

  return (
    <div className="flex flex-col flex-1">
      <Header title="Gestão de Eventos" subtitle="Ciclo de vida completo — Prospecção ao Fechamento" />

      <div className="flex-1 p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-indigo-700">{activeEvents}</div>
            <div className="text-xs text-slate-500">Eventos Ativos</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-700">{formatCurrency(totalRevenue)}</div>
            <div className="text-xs text-slate-500">Receita Total Pipeline</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-amber-700">
              {mockEvents.reduce((s, e) => s + e.confirmedGuests, 0).toLocaleString("pt-BR")}
            </div>
            <div className="text-xs text-slate-500">Total Confirmados</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-slate-700">
              {mockEvents.filter(e => e.status === "fechado").length}
            </div>
            <div className="text-xs text-slate-500">Realizados</div>
          </CardContent></Card>
        </div>

        {/* Filters + View Toggle */}
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as EventStatus | "all")}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
          >
            <option value="all">Todos os status</option>
            {Object.entries(EVENT_STATUS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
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
          <div className="flex rounded-lg border border-slate-200 overflow-hidden">
            <button
              onClick={() => setView("list")}
              className={`px-3 py-2 text-xs font-medium transition-colors ${view === "list" ? "bg-indigo-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >Lista</button>
            <button
              onClick={() => setView("kanban")}
              className={`px-3 py-2 text-xs font-medium transition-colors ${view === "kanban" ? "bg-indigo-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >Kanban</button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
            <Plus className="w-4 h-4" /> Novo Evento
          </button>
        </div>

        {view === "kanban" ? (
          /* Kanban View */
          <div className="flex gap-4 overflow-x-auto pb-4">
            {kanbanCols.map((col) => {
              const colEvents = mockEvents.filter(e => e.status === col);
              const colInfo = EVENT_STATUS[col];
              return (
                <div key={col} className="flex-shrink-0 w-64">
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-t-lg ${colInfo.bg}`}>
                    <span className="text-xs font-semibold">{colInfo.label}</span>
                    <span className="ml-auto w-5 h-5 bg-white/50 rounded-full text-xs font-bold flex items-center justify-center">
                      {colEvents.length}
                    </span>
                  </div>
                  <div className="space-y-2 p-2 bg-slate-100 rounded-b-lg min-h-32">
                    {colEvents.map((event) => {
                      const bu = BUSINESS_UNITS[event.businessUnit];
                      return (
                        <div
                          key={event.id}
                          onClick={() => setSelected(event.id === selected ? null : event.id)}
                          className="bg-white rounded-lg p-3 shadow-sm cursor-pointer hover:shadow-md transition-shadow border border-slate-100"
                        >
                          <div className="text-sm font-medium text-slate-900 mb-1 leading-tight">{event.name}</div>
                          <div className="flex items-center gap-1 mb-2">
                            <Badge className={bu.bg + " text-[10px]"}>{bu.name}</Badge>
                          </div>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(event.date)}</span>
                            {event.revenue > 0 && <span className="text-emerald-600 font-medium">{formatCurrency(event.revenue / 1000).replace(",00", "k")}</span>}
                          </div>
                        </div>
                      );
                    })}
                    {colEvents.length === 0 && (
                      <div className="text-xs text-slate-400 text-center py-4">Vazio</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* List View */
          <div className="flex gap-5">
            <div className="flex-1 min-w-0">
              <Card>
                <div className="divide-y divide-slate-100">
                  {filtered.map((event) => {
                    const bu = BUSINESS_UNITS[event.businessUnit];
                    const days = daysUntil(event.date);
                    const completedTasks = event.tasks.filter(t => t.done).length;
                    const margin = event.revenue > 0 ? ((event.revenue - event.cost) / event.revenue * 100).toFixed(0) : null;
                    return (
                      <div
                        key={event.id}
                        onClick={() => setSelected(event.id === selected ? null : event.id)}
                        className={`px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors ${selected === event.id ? "bg-indigo-50 border-l-2 border-indigo-500" : ""}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-slate-900">{event.name}</span>
                              <Badge className={bu.bg}>{bu.name}</Badge>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{event.venue}, {event.city}</span>
                              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(event.date)} ({days > 0 ? `em ${days}d` : "realizado"})</span>
                              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{event.confirmedGuests}/{event.expectedGuests}</span>
                            </div>
                            <LifecyclePipeline status={event.status} />
                          </div>
                          <div className="text-right flex-shrink-0">
                            {event.revenue > 0 && (
                              <>
                                <div className="text-sm font-semibold text-slate-900">{formatCurrency(event.revenue)}</div>
                                {margin && <div className="text-xs text-emerald-600">Margem: {margin}%</div>}
                              </>
                            )}
                            {event.tasks.length > 0 && (
                              <div className="text-xs text-slate-400 mt-1">
                                {completedTasks}/{event.tasks.length} tarefas
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Detail Panel */}
            {selectedEvent && (
              <div className="w-80 flex-shrink-0 space-y-3">
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-slate-900 mb-1">{selectedEvent.name}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className={BUSINESS_UNITS[selectedEvent.businessUnit].bg}>
                        {BUSINESS_UNITS[selectedEvent.businessUnit].name}
                      </Badge>
                      <Badge className={EVENT_STATUS[selectedEvent.status].bg}>
                        {EVENT_STATUS[selectedEvent.status].label}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Data</span>
                        <span className="font-medium">{formatDate(selectedEvent.date)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Local</span>
                        <span className="font-medium text-right">{selectedEvent.venue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Confirmados</span>
                        <span className="font-medium">{selectedEvent.confirmedGuests}/{selectedEvent.expectedGuests}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Perfil</span>
                        <span className="font-medium">{selectedEvent.femalePercent}% F / {selectedEvent.malePercent}% M</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Faixa etária</span>
                        <span className="font-medium">{selectedEvent.ageGroup}</span>
                      </div>
                      {selectedEvent.revenue > 0 && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Receita</span>
                            <span className="font-semibold text-emerald-700">{formatCurrency(selectedEvent.revenue)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Custo</span>
                            <span className="font-medium text-red-600">{formatCurrency(selectedEvent.cost)}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100 pt-2">
                            <span className="text-slate-500">Resultado</span>
                            <span className="font-bold text-emerald-700">{formatCurrency(selectedEvent.revenue - selectedEvent.cost)}</span>
                          </div>
                        </>
                      )}
                    </div>
                    {director && (
                      <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
                        <p className="text-xs font-semibold text-indigo-800 mb-1">Diretor Responsável</p>
                        <p className="text-sm font-medium text-indigo-900">{director.name}</p>
                        <p className="text-xs text-indigo-600">{director.role} · {director.institution}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Task Checklist */}
                {selectedEvent.tasks.length > 0 && (
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Checklist</CardTitle>
                        <span className="text-xs text-slate-500">
                          {selectedEvent.tasks.filter(t => t.done).length}/{selectedEvent.tasks.length}
                        </span>
                      </div>
                      {/* Progress bar */}
                      <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                        <div
                          className="bg-indigo-600 h-1.5 rounded-full transition-all"
                          style={{ width: `${(selectedEvent.tasks.filter(t => t.done).length / selectedEvent.tasks.length) * 100}%` }}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 space-y-2">
                      {selectedEvent.tasks.map((task) => (
                        <div key={task.id} className="flex items-start gap-2">
                          {task.done
                            ? <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            : <Circle className="w-4 h-4 text-slate-300 flex-shrink-0 mt-0.5" />}
                          <div>
                            <p className={`text-sm ${task.done ? "line-through text-slate-400" : "text-slate-700"}`}>{task.title}</p>
                            {task.dueDate && !task.done && (
                              <p className="text-xs text-slate-400">Prazo: {formatDate(task.dueDate)}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Consumption Data */}
                {selectedEvent.consumptionData && selectedEvent.consumptionData.length > 0 && (
                  <Card>
                    <CardHeader><CardTitle>Consumo Real vs. Estimado</CardTitle></CardHeader>
                    <CardContent className="p-4 space-y-3">
                      {selectedEvent.consumptionData.map((item) => {
                        const diff = item.actual - item.estimated;
                        const pct = ((item.actual / item.estimated) * 100).toFixed(0);
                        return (
                          <div key={item.itemId}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-slate-700 font-medium">{item.itemName}</span>
                              <span className={diff > 0 ? "text-red-500" : "text-emerald-500"}>
                                {diff > 0 ? "+" : ""}{diff} {item.unit} ({pct}%)
                              </span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5">
                              <div
                                className={`h-1.5 rounded-full ${Number(pct) > 100 ? "bg-red-400" : "bg-emerald-400"}`}
                                style={{ width: `${Math.min(Number(pct), 150)}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                              <span>Estimado: {item.estimated}</span>
                              <span>Real: {item.actual}</span>
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
