// Business Units
export type BusinessUnit = "angatu" | "grpp" | "labels" | "corporativo";

export const BUSINESS_UNITS: Record<BusinessUnit, { name: string; color: string; bg: string }> = {
  angatu: { name: "Angatu", color: "#f59e0b", bg: "bg-amber-100 text-amber-800" },
  grpp: { name: "GRPP", color: "#6470f3", bg: "bg-indigo-100 text-indigo-800" },
  labels: { name: "Labels", color: "#10b981", bg: "bg-emerald-100 text-emerald-800" },
  corporativo: { name: "Corporativo", color: "#3b82f6", bg: "bg-blue-100 text-blue-800" },
};

// Event Status
export type EventStatus = "prospeccao" | "proposta" | "contratado" | "planejamento" | "execucao" | "pos_evento" | "fechado" | "cancelado";

export const EVENT_STATUS: Record<EventStatus, { label: string; color: string; bg: string }> = {
  prospeccao: { label: "Prospecção", color: "#f59e0b", bg: "bg-amber-100 text-amber-800" },
  proposta: { label: "Proposta", color: "#f97316", bg: "bg-orange-100 text-orange-800" },
  contratado: { label: "Contratado", color: "#6470f3", bg: "bg-indigo-100 text-indigo-800" },
  planejamento: { label: "Planejamento", color: "#8b5cf6", bg: "bg-purple-100 text-purple-800" },
  execucao: { label: "Em Execução", color: "#3b82f6", bg: "bg-blue-100 text-blue-800" },
  pos_evento: { label: "Pós-evento", color: "#06b6d4", bg: "bg-cyan-100 text-cyan-800" },
  fechado: { label: "Fechado", color: "#10b981", bg: "bg-emerald-100 text-emerald-800" },
  cancelado: { label: "Cancelado", color: "#ef4444", bg: "bg-red-100 text-red-800" },
};

// Client
export type ClientType = "formando" | "responsavel" | "diretor" | "empresa";
export type RelationshipStatus = "ativo" | "inativo" | "prospecto" | "ex_cliente";

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: ClientType;
  businessUnit: BusinessUnit;
  eventIds: string[];
  createdAt: string;
  lastContact?: string;
  tags: string[];
  notes?: string;
  status: RelationshipStatus;
  cpf?: string;
  cnpj?: string;
  hasUniversityOrigin?: boolean; // for corporativo: ~80% came from university segment
  score?: number; // reactivation score
}

// Director / Strategic Contact
export interface Director {
  id: string;
  name: string;
  role: string;
  institution: string;
  phone: string;
  email: string;
  linkedinUrl?: string;
  linkedinNotes?: string;
  businessUnit: BusinessUnit;
  lastContact: string;
  eventsCount: number;
  notes?: string;
  status: "ativo" | "prospecto" | "inativo" | "perdido";
  interactions: DirectorInteraction[];
  openOpportunities?: string[];
}

export interface DirectorInteraction {
  id: string;
  date: string;
  type: "reuniao" | "ligacao" | "evento" | "proposta" | "whatsapp" | "email";
  description: string;
}

// Event Task
export interface EventTask {
  id: string;
  title: string;
  done: boolean;
  dueDate?: string;
  phase: EventStatus;
}

// Event
export interface Event {
  id: string;
  name: string;
  businessUnit: BusinessUnit;
  status: EventStatus;
  date: string;
  venue: string;
  city: string;
  expectedGuests: number;
  confirmedGuests: number;
  femalePercent: number;
  malePercent: number;
  ageGroup: string;
  revenue: number;
  cost: number;
  clientIds: string[];
  directorId?: string;
  ticketingSystem?: string;
  zigReportUrl?: string;
  notes?: string;
  tasks: EventTask[];
  consumptionData?: ConsumptionData[];
}

export interface ConsumptionData {
  itemId: string;
  itemName: string;
  estimated: number;
  actual: number;
  unit: string;
}

// Inventory
export type ItemCategory = "bebidas" | "alimentacao" | "decoracao" | "audiovisual" | "seguranca" | "limpeza" | "outros";

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: ItemCategory;
  unit: string;
  currentStock: number;
  minimumStock: number;
  costPerUnit: number;
  supplier: string;
  supplierId: string;
  lastUpdated: string;
  expiryDate?: string;
  businessUnit: BusinessUnit;
  avgConsumption?: number;
  lastMovement?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  category: ItemCategory;
}

export interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: "entrada" | "saida" | "reserva" | "retorno" | "ajuste";
  quantity: number;
  eventId?: string;
  eventName?: string;
  date: string;
  notes?: string;
  confirmedBy?: string;
}

export interface PurchaseOrder {
  id: string;
  itemId: string;
  itemName: string;
  quantity: number;
  unitCost: number;
  total: number;
  supplier: string;
  status: "pendente" | "aprovado" | "entregue" | "cancelado";
  eventId?: string;
  requestedAt: string;
  deliveryDate?: string;
}

// CS / Tickets
export type TicketCategory = "ingresso" | "pagamento" | "data_evento" | "logistica" | "dress_code" | "buffet" | "reclamacao" | "outros";
export type TicketStatus = "aberto" | "em_atendimento" | "aguardando_cliente" | "resolvido" | "escalado";
export type TicketChannel = "whatsapp" | "email" | "instagram" | "telefone";

export interface Ticket {
  id: string;
  protocol: string;
  clientName: string;
  clientId?: string;
  channel: TicketChannel;
  category: TicketCategory;
  status: TicketStatus;
  priority: "alta" | "media" | "baixa";
  businessUnit: BusinessUnit;
  eventId?: string;
  eventName?: string;
  subject: string;
  messages: TicketMessage[];
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  slaMinutes: number;
  nps?: number;
}

export interface TicketMessage {
  id: string;
  content: string;
  isBot: boolean;
  isInternal: boolean;
  author: string;
  createdAt: string;
}

// Fiscal / NF
export type NFType = "NF-e" | "NFS-e" | "CT-e";
export type NFStatus = "rascunho" | "emitida" | "cancelada" | "rejeitada" | "pendente";

export interface Invoice {
  id: string;
  number: string;
  type: NFType;
  status: NFStatus;
  issueDate: string;
  dueDate?: string;
  clientName: string;
  clientDocument: string;
  eventId?: string;
  eventName?: string;
  businessUnit: BusinessUnit;
  services: InvoiceService[];
  totalValue: number;
  taxPercent: number;
  tax: number;
  notes?: string;
  osId?: string;
}

export interface InvoiceService {
  description: string;
  quantity: number;
  unitValue: number;
  total: number;
}

export interface ServiceOrder {
  id: string;
  number: string;
  eventId: string;
  eventName: string;
  clientName: string;
  businessUnit: BusinessUnit;
  status: "rascunho" | "aprovada" | "nf_emitida" | "recebida" | "cancelada";
  totalValue: number;
  createdAt: string;
  approvedAt?: string;
  invoiceId?: string;
}

// Prospection
export interface ProspectScore {
  clientId: string;
  clientName: string;
  score: number;
  lastEvent?: string;
  daysSinceLastContact: number;
  eventsCount: number;
  potential: "alto" | "medio" | "baixo";
  suggestedChannel: "whatsapp" | "email" | "linkedin";
  suggestedMessage?: string;
  contacted: boolean;
  contactedAt?: string;
}

// Graph connection
export interface GraphConnection {
  source: string;
  target: string;
  weight: number;
  type: "mesmo_evento" | "mesmo_diretor" | "indicacao";
}

// Oracle / Chat
export interface OracleMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  timestamp: string;
}
