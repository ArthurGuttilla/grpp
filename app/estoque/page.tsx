"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockInventory, mockMovements, mockPurchaseOrders, mockSuppliers } from "@/lib/mock-data";
import { BUSINESS_UNITS } from "@/lib/types";
import { formatCurrency, formatDate, daysUntil } from "@/lib/utils";
import {
  Package, AlertTriangle, Search, Plus, ArrowDownCircle, ArrowUpCircle,
  ShoppingCart, RotateCcw, Clock, TrendingDown, ChevronDown, Filter,
  CheckCircle2, XCircle, Truck,
} from "lucide-react";
import type { ItemCategory } from "@/lib/types";

const CATEGORY_LABELS: Record<ItemCategory, string> = {
  bebidas: "Bebidas",
  alimentacao: "Alimentação",
  decoracao: "Decoração",
  audiovisual: "Audiovisual",
  seguranca: "Segurança",
  limpeza: "Limpeza",
  outros: "Outros",
};

const MOVEMENT_ICONS = {
  entrada: ArrowDownCircle,
  saida: ArrowUpCircle,
  reserva: Package,
  retorno: RotateCcw,
  ajuste: Filter,
};

const MOVEMENT_COLORS = {
  entrada: "text-emerald-500",
  saida: "text-red-500",
  reserva: "text-indigo-500",
  retorno: "text-blue-500",
  ajuste: "text-amber-500",
};

const PO_STATUS_LABELS = {
  pendente: { label: "Pendente", className: "bg-amber-100 text-amber-700" },
  aprovado: { label: "Aprovado", className: "bg-blue-100 text-blue-700" },
  entregue: { label: "Entregue", className: "bg-emerald-100 text-emerald-700" },
  cancelado: { label: "Cancelado", className: "bg-red-100 text-red-600" },
};

export default function EstoquePage() {
  const [tab, setTab] = useState<"inventory" | "movements" | "orders">("inventory");
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<ItemCategory | "all">("all");

  const filteredInventory = mockInventory.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCategory === "all" || item.category === filterCategory;
    return matchSearch && matchCat;
  });

  const lowStockItems = mockInventory.filter(i => i.currentStock <= i.minimumStock);
  const expiringItems = mockInventory.filter(i => i.expiryDate && daysUntil(i.expiryDate) <= 45);
  const slowMovingItems = mockInventory.filter(i => {
    if (!i.lastMovement) return false;
    const days = (Date.now() - new Date(i.lastMovement).getTime()) / (1000 * 60 * 60 * 24);
    return days > 240;
  });

  const totalStockValue = mockInventory.reduce((s, i) => s + i.currentStock * i.costPerUnit, 0);

  return (
    <div className="flex flex-col flex-1">
      <Header title="Estoque — Inteligência de Abastecimento" subtitle="Controle completo do circuito interno e externo" />

      <div className="flex-1 p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-slate-900">{mockInventory.length}</div>
            <div className="text-xs text-slate-500">SKUs Cadastrados</div>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-700">{formatCurrency(totalStockValue)}</div>
            <div className="text-xs text-slate-500">Valor em Estoque</div>
          </CardContent></Card>
          <Card className="border-red-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">{lowStockItems.length}</div>
            <div className="text-xs text-red-500">Itens Críticos (abaixo do mínimo)</div>
          </CardContent></Card>
          <Card className="border-amber-200"><CardContent className="p-4">
            <div className="text-2xl font-bold text-amber-600">{expiringItems.length}</div>
            <div className="text-xs text-amber-500">Vencendo em 45 dias</div>
          </CardContent></Card>
        </div>

        {/* Alerts */}
        {(lowStockItems.length > 0 || expiringItems.length > 0 || slowMovingItems.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {lowStockItems.length > 0 && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-sm font-semibold text-red-800">Estoque Crítico</span>
                  </div>
                  {lowStockItems.map((item) => (
                    <div key={item.id} className="text-xs text-red-700 py-1 border-b border-red-100 last:border-0">
                      <span className="font-medium">{item.name.split(" ").slice(0, 3).join(" ")}</span>
                      <span className="text-red-500 ml-2">{item.currentStock}/{item.minimumStock} {item.unit}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
            {expiringItems.length > 0 && (
              <Card className="border-amber-200 bg-amber-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-semibold text-amber-800">Vencimento Próximo</span>
                  </div>
                  {expiringItems.map((item) => (
                    <div key={item.id} className="text-xs text-amber-700 py-1 border-b border-amber-100 last:border-0">
                      <span className="font-medium">{item.name.split(" ").slice(0, 3).join(" ")}</span>
                      <span className="ml-2">vence em {daysUntil(item.expiryDate!)}d</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
            {slowMovingItems.length > 0 && (
              <Card className="border-slate-200 bg-slate-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingDown className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700">Giro Baixo (+8 meses)</span>
                  </div>
                  {slowMovingItems.map((item) => (
                    <div key={item.id} className="text-xs text-slate-600 py-1 border-b border-slate-100 last:border-0">
                      <span className="font-medium">{item.name.split(" ").slice(0, 3).join(" ")}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
          {(["inventory", "movements", "orders"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              {t === "inventory" ? "Estoque" : t === "movements" ? "Movimentações" : "Pedidos de Compra"}
            </button>
          ))}
        </div>

        {tab === "inventory" && (
          <>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nome ou SKU..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none bg-white"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as ItemCategory | "all")}
                className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
              >
                <option value="all">Todas as categorias</option>
                {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                <Plus className="w-4 h-4" /> Novo SKU
              </button>
            </div>

            <Card>
              <div className="divide-y divide-slate-100">
                <div className="px-5 py-2.5 bg-slate-50 grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  <span className="w-12">SKU</span>
                  <span>Item</span>
                  <span className="text-right">Saldo</span>
                  <span className="text-right">Mín.</span>
                  <span className="text-right">Custo Unit.</span>
                  <span className="text-right">Total</span>
                </div>
                {filteredInventory.map((item) => {
                  const isLow = item.currentStock <= item.minimumStock;
                  const isExpiring = item.expiryDate && daysUntil(item.expiryDate) <= 45;
                  return (
                    <div key={item.id} className={`px-5 py-3 grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 items-center ${isLow ? "bg-red-50/50" : ""}`}>
                      <span className="w-12 text-xs font-mono text-slate-400">{item.sku}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-900">{item.name}</span>
                          {isLow && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                          {isExpiring && <Clock className="w-3.5 h-3.5 text-amber-500" />}
                        </div>
                        <div className="text-xs text-slate-500">
                          {CATEGORY_LABELS[item.category]} · {item.supplier}
                          {item.expiryDate && <span className="ml-2">· Venc. {formatDate(item.expiryDate)}</span>}
                        </div>
                      </div>
                      <span className={`text-sm font-bold text-right ${isLow ? "text-red-600" : "text-slate-900"}`}>
                        {item.currentStock.toLocaleString("pt-BR")} {item.unit}
                      </span>
                      <span className="text-sm text-slate-500 text-right">{item.minimumStock} {item.unit}</span>
                      <span className="text-sm text-slate-700 text-right">{formatCurrency(item.costPerUnit)}</span>
                      <span className="text-sm font-semibold text-slate-900 text-right">
                        {formatCurrency(item.currentStock * item.costPerUnit)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>
          </>
        )}

        {tab === "movements" && (
          <Card>
            <div className="divide-y divide-slate-100">
              <div className="px-5 py-2.5 bg-slate-50 grid grid-cols-[auto_1fr_auto_auto] gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                <span>Tipo</span>
                <span>Item / Evento</span>
                <span className="text-right">Quantidade</span>
                <span className="text-right">Data</span>
              </div>
              {mockMovements.map((mv) => {
                const Icon = MOVEMENT_ICONS[mv.type] || Package;
                const color = MOVEMENT_COLORS[mv.type];
                const typeLabels = {
                  entrada: "Entrada", saida: "Saída", reserva: "Reserva", retorno: "Retorno", ajuste: "Ajuste"
                };
                return (
                  <div key={mv.id} className="px-5 py-3 grid grid-cols-[auto_1fr_auto_auto] gap-4 items-center">
                    <div className={`flex items-center gap-2 ${color}`}>
                      <Icon className="w-4 h-4" />
                      <span className="text-xs font-semibold">{typeLabels[mv.type]}</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{mv.itemName}</div>
                      {mv.eventName && <div className="text-xs text-slate-500">{mv.eventName}</div>}
                      {mv.confirmedBy && <div className="text-xs text-slate-400">por {mv.confirmedBy}</div>}
                    </div>
                    <span className={`text-sm font-bold text-right ${mv.type === "saida" ? "text-red-600" : "text-emerald-600"}`}>
                      {mv.type === "saida" ? "-" : "+"}{mv.quantity}
                    </span>
                    <span className="text-sm text-slate-500 text-right">{formatDate(mv.date)}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {tab === "orders" && (
          <>
            <div className="flex justify-between items-center">
              <div />
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                <ShoppingCart className="w-4 h-4" /> Novo Pedido
              </button>
            </div>
            <Card>
              <div className="divide-y divide-slate-100">
                {mockPurchaseOrders.map((po) => {
                  const statusInfo = PO_STATUS_LABELS[po.status];
                  return (
                    <div key={po.id} className="px-5 py-4 flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-slate-900">{po.itemName}</span>
                          <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                        </div>
                        <div className="text-xs text-slate-500">
                          Fornecedor: {po.supplier} · Qtd: {po.quantity} · Entrega prevista: {po.deliveryDate ? formatDate(po.deliveryDate) : "—"}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-slate-900">{formatCurrency(po.total)}</div>
                        <div className="text-xs text-slate-400">{formatCurrency(po.unitCost)}/un</div>
                      </div>
                      <div className="flex gap-2">
                        {po.status === "pendente" && (
                          <>
                            <button className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors">
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors">
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        {po.status === "aprovado" && (
                          <button className="p-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors">
                            <Truck className="w-4 h-4" />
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
