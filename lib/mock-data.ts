import type {
  Client, Director, Event, InventoryItem, Supplier, StockMovement, PurchaseOrder,
  Ticket, Invoice, ServiceOrder, ProspectScore, GraphConnection,
} from "./types";

// ─────────────────────────────────────────────────────────────
// CLIENTS
// ─────────────────────────────────────────────────────────────
export const mockClients: Client[] = [
  {
    id: "c1", name: "Ana Luiza Ferreira", email: "ana@email.com", phone: "(11) 99834-5612",
    type: "formando", businessUnit: "angatu", eventIds: ["e1"], createdAt: "2024-03-10",
    lastContact: "2025-02-15", tags: ["VIP", "formando 2025"], status: "ativo",
    cpf: "123.456.789-00", score: 85,
  },
  {
    id: "c2", name: "Carlos Andrade", email: "carlos@empresa.com.br", phone: "(11) 98765-4321",
    type: "empresa", businessUnit: "corporativo", eventIds: ["e3"], createdAt: "2023-06-01",
    lastContact: "2025-01-20", tags: ["indicador frequente"], status: "ativo",
    cnpj: "12.345.678/0001-99", hasUniversityOrigin: true, score: 92,
  },
  {
    id: "c3", name: "Beatriz Oliveira", email: "beatriz@gmail.com", phone: "(11) 97654-3210",
    type: "formando", businessUnit: "grpp", eventIds: ["e2"], createdAt: "2024-08-22",
    lastContact: "2025-01-05", tags: ["formando 2025"], status: "ativo", score: 60,
  },
  {
    id: "c4", name: "Ricardo Matos", email: "ricardo@gmail.com", phone: "(11) 96543-2109",
    type: "responsavel", businessUnit: "angatu", eventIds: ["e1"], createdAt: "2024-03-10",
    lastContact: "2024-11-30", tags: [], status: "ativo",
  },
  {
    id: "c5", name: "TechCorp Eventos LTDA", email: "eventos@techcorp.com.br", phone: "(11) 3456-7890",
    type: "empresa", businessUnit: "corporativo", eventIds: ["e4"], createdAt: "2022-01-15",
    lastContact: "2024-06-10", tags: ["VIP"], status: "ex_cliente",
    cnpj: "98.765.432/0001-01", hasUniversityOrigin: false, score: 78,
  },
  {
    id: "c6", name: "Mariana Costa", email: "mariana@email.com", phone: "(11) 95432-1098",
    type: "formando", businessUnit: "grpp", eventIds: [], createdAt: "2021-09-01",
    lastContact: "2022-12-05", tags: ["formando 2022"], status: "ex_cliente", score: 45,
  },
  {
    id: "c7", name: "Felipe Santos", email: "felipe@startup.io", phone: "(11) 94321-0987",
    type: "empresa", businessUnit: "corporativo", eventIds: [], createdAt: "2025-01-10",
    lastContact: "2025-01-10", tags: ["prospecto quente"], status: "prospecto",
    cnpj: "11.222.333/0001-44", hasUniversityOrigin: true, score: 70,
  },
];

// ─────────────────────────────────────────────────────────────
// DIRECTORS
// ─────────────────────────────────────────────────────────────
export const mockDirectors: Director[] = [
  {
    id: "d1", name: "João Silva", role: "Diretor de Eventos", institution: "Colégio São Paulo",
    phone: "(11) 99111-2233", email: "joao.silva@colegiosaopaulo.edu.br",
    linkedinUrl: "https://linkedin.com/in/joaosilva", businessUnit: "angatu",
    lastContact: "2025-01-20", eventsCount: 8, status: "ativo",
    linkedinNotes: "Promovido a diretor geral em set/2024",
    interactions: [
      { id: "i1", date: "2025-01-20", type: "reuniao", description: "Reunião para evento 2025" },
      { id: "i2", date: "2024-11-05", type: "evento", description: "Formatura Turma A - sucesso" },
      { id: "i3", date: "2024-09-15", type: "ligacao", description: "Alinhamento de contrato" },
    ],
    openOpportunities: ["Formatura 2025 - Turma B (200 alunos)"],
  },
  {
    id: "d2", name: "Patrícia Rocha", role: "Coord. de Eventos", institution: "USP — FFLCH",
    phone: "(11) 98222-3344", email: "patricia.rocha@usp.br",
    linkedinUrl: "https://linkedin.com/in/patriciarocha", businessUnit: "grpp",
    lastContact: "2024-12-10", eventsCount: 5, status: "ativo",
    interactions: [
      { id: "i4", date: "2024-12-10", type: "proposta", description: "Proposta para formatura FEA 2025" },
      { id: "i5", date: "2024-08-20", type: "evento", description: "Formatura Letras 2024" },
    ],
    openOpportunities: ["Formatura FEA 2025 (350 alunos)"],
  },
  {
    id: "d3", name: "Marcos Vieira", role: "Gestor de RH", institution: "Banco Itaú",
    phone: "(11) 97333-4455", email: "marcos.vieira@itau.com.br",
    businessUnit: "corporativo", lastContact: "2024-10-01", eventsCount: 3, status: "inativo",
    interactions: [
      { id: "i6", date: "2024-10-01", type: "email", description: "Follow-up sobre evento de fim de ano" },
    ],
  },
  {
    id: "d4", name: "Fernanda Lima", role: "Diretora Acadêmica", institution: "ETEC Centro",
    phone: "(11) 96444-5566", email: "fernanda.lima@etec.sp.gov.br",
    businessUnit: "angatu", lastContact: "2025-02-28", eventsCount: 2, status: "prospecto",
    interactions: [
      { id: "i7", date: "2025-02-28", type: "reuniao", description: "Primeiro contato, muito interessada" },
    ],
    openOpportunities: ["Formatura 2025 (180 alunos)"],
  },
];

// ─────────────────────────────────────────────────────────────
// EVENTS
// ─────────────────────────────────────────────────────────────
export const mockEvents: Event[] = [
  {
    id: "e1", name: "Formatura Colégio São Paulo — Turma 2025",
    businessUnit: "angatu", status: "planejamento", date: "2025-07-12",
    venue: "Centro de Eventos WTC", city: "São Paulo",
    expectedGuests: 350, confirmedGuests: 280, femalePercent: 52, malePercent: 48,
    ageGroup: "17-19 anos", revenue: 185000, cost: 110000,
    clientIds: ["c1", "c4"], directorId: "d1",
    ticketingSystem: "Zig", notes: "Turma grande, open bar premium",
    tasks: [
      { id: "t1", title: "Fechar contrato do venue", done: true, dueDate: "2025-03-01", phase: "contratado" },
      { id: "t2", title: "Definir cardápio de bebidas", done: true, dueDate: "2025-04-15", phase: "planejamento" },
      { id: "t3", title: "Enviar convites digitais", done: false, dueDate: "2025-05-01", phase: "planejamento" },
      { id: "t4", title: "Reservar estoque de bebidas", done: false, dueDate: "2025-06-01", phase: "planejamento" },
      { id: "t5", title: "Confirmar equipe de segurança", done: false, dueDate: "2025-06-15", phase: "execucao" },
    ],
  },
  {
    id: "e2", name: "Formatura USP FFLCH — Letras 2025",
    businessUnit: "grpp", status: "contratado", date: "2025-09-20",
    venue: "Espaço das Américas", city: "São Paulo",
    expectedGuests: 500, confirmedGuests: 410, femalePercent: 68, malePercent: 32,
    ageGroup: "22-26 anos", revenue: 310000, cost: 190000,
    clientIds: ["c3"], directorId: "d2",
    ticketingSystem: "Zig",
    tasks: [
      { id: "t6", title: "Assinar contrato", done: true, dueDate: "2025-02-15", phase: "contratado" },
      { id: "t7", title: "Iniciar venda de ingressos na Zig", done: false, dueDate: "2025-04-01", phase: "planejamento" },
    ],
  },
  {
    id: "e3", name: "Festa Corporativa Itaú — Confraternização",
    businessUnit: "corporativo", status: "prospeccao", date: "2025-12-05",
    venue: "A definir", city: "São Paulo",
    expectedGuests: 800, confirmedGuests: 0, femalePercent: 45, malePercent: 55,
    ageGroup: "28-45 anos", revenue: 0, cost: 0,
    clientIds: ["c2"], directorId: "d3",
    tasks: [],
  },
  {
    id: "e4", name: "Label Night — House & Tech",
    businessUnit: "labels", status: "fechado", date: "2025-02-01",
    venue: "D-Edge Club", city: "São Paulo",
    expectedGuests: 1200, confirmedGuests: 1150, femalePercent: 40, malePercent: 60,
    ageGroup: "20-30 anos", revenue: 95000, cost: 60000,
    clientIds: [], ticketingSystem: "Zig",
    tasks: [],
    consumptionData: [
      { itemId: "inv1", itemName: "Cerveja Long Neck", estimated: 600, actual: 720, unit: "un" },
      { itemId: "inv2", itemName: "Vinho Tinto", estimated: 80, actual: 50, unit: "garrafa" },
      { itemId: "inv3", itemName: "Água Mineral 500ml", estimated: 400, actual: 480, unit: "un" },
    ],
  },
  {
    id: "e5", name: "Formatura ETEC Centro — Técnico em ADM",
    businessUnit: "angatu", status: "prospeccao", date: "2025-11-15",
    venue: "A confirmar", city: "São Paulo",
    expectedGuests: 180, confirmedGuests: 0, femalePercent: 60, malePercent: 40,
    ageGroup: "17-20 anos", revenue: 0, cost: 0,
    clientIds: [], directorId: "d4",
    tasks: [
      { id: "t8", title: "Enviar proposta comercial", done: false, dueDate: "2025-03-15", phase: "proposta" },
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// SUPPLIERS
// ─────────────────────────────────────────────────────────────
export const mockSuppliers: Supplier[] = [
  { id: "s1", name: "Distribuidora Paulista de Bebidas", contactName: "Roberto Lima", phone: "(11) 3456-7890", email: "vendas@dpbebidas.com.br", category: "bebidas" },
  { id: "s2", name: "Ambev Distribuidor SP", contactName: "Carla Mendes", phone: "(11) 2345-6789", email: "carla@ambevsp.com.br", category: "bebidas" },
  { id: "s3", name: "Decor Eventos Premium", contactName: "Paulo Torres", phone: "(11) 9876-5432", email: "contato@decorpremium.com.br", category: "decoracao" },
  { id: "s4", name: "Tech Audio Visual", contactName: "Sandra Reis", phone: "(11) 8765-4321", email: "locacao@techav.com.br", category: "audiovisual" },
];

// ─────────────────────────────────────────────────────────────
// INVENTORY
// ─────────────────────────────────────────────────────────────
export const mockInventory: InventoryItem[] = [
  {
    id: "inv1", name: "Cerveja Long Neck Heineken 330ml", sku: "BEB-001", category: "bebidas",
    unit: "un", currentStock: 2400, minimumStock: 500, costPerUnit: 5.50,
    supplier: "Ambev Distribuidor SP", supplierId: "s2",
    lastUpdated: "2025-02-10", expiryDate: "2025-08-01",
    businessUnit: "grpp", avgConsumption: 680, lastMovement: "2025-02-01",
  },
  {
    id: "inv2", name: "Vinho Tinto Santa Carolina 750ml", sku: "BEB-002", category: "bebidas",
    unit: "garrafa", currentStock: 180, minimumStock: 50, costPerUnit: 28.00,
    supplier: "Distribuidora Paulista de Bebidas", supplierId: "s1",
    lastUpdated: "2025-01-20", expiryDate: "2026-06-01",
    businessUnit: "grpp", avgConsumption: 65, lastMovement: "2025-02-01",
  },
  {
    id: "inv3", name: "Água Mineral s/ Gás 500ml", sku: "BEB-003", category: "bebidas",
    unit: "un", currentStock: 1200, minimumStock: 300, costPerUnit: 1.20,
    supplier: "Distribuidora Paulista de Bebidas", supplierId: "s1",
    lastUpdated: "2025-02-10", expiryDate: "2026-01-01",
    businessUnit: "grpp", avgConsumption: 450, lastMovement: "2025-02-01",
  },
  {
    id: "inv4", name: "Whisky Jack Daniel's 1L", sku: "BEB-004", category: "bebidas",
    unit: "garrafa", currentStock: 24, minimumStock: 10, costPerUnit: 145.00,
    supplier: "Distribuidora Paulista de Bebidas", supplierId: "s1",
    lastUpdated: "2025-02-10", expiryDate: "2027-01-01",
    businessUnit: "corporativo", avgConsumption: 12, lastMovement: "2024-12-15",
  },
  {
    id: "inv5", name: "Energético Red Bull 250ml", sku: "BEB-005", category: "bebidas",
    unit: "un", currentStock: 85, minimumStock: 200, costPerUnit: 8.90,
    supplier: "Ambev Distribuidor SP", supplierId: "s2",
    lastUpdated: "2025-02-05", expiryDate: "2025-04-10",
    businessUnit: "labels", avgConsumption: 180, lastMovement: "2025-02-01",
  },
  {
    id: "inv6", name: "Espumante Chandon 750ml", sku: "BEB-006", category: "bebidas",
    unit: "garrafa", currentStock: 300, minimumStock: 60, costPerUnit: 85.00,
    supplier: "Distribuidora Paulista de Bebidas", supplierId: "s1",
    lastUpdated: "2025-01-28", expiryDate: "2026-09-01",
    businessUnit: "angatu", avgConsumption: 90, lastMovement: "2025-01-15",
  },
  {
    id: "inv7", name: "Vodka Absolut 1L", sku: "BEB-007", category: "bebidas",
    unit: "garrafa", currentStock: 40, minimumStock: 20, costPerUnit: 92.00,
    supplier: "Distribuidora Paulista de Bebidas", supplierId: "s1",
    lastUpdated: "2024-06-01", expiryDate: "2027-06-01",
    businessUnit: "labels", avgConsumption: 8, lastMovement: "2024-06-01",
  },
];

export const mockMovements: StockMovement[] = [
  { id: "mv1", itemId: "inv1", itemName: "Cerveja Long Neck Heineken", type: "saida", quantity: 720, eventId: "e4", eventName: "Label Night — House & Tech", date: "2025-02-01", confirmedBy: "Estoqueista A" },
  { id: "mv2", itemId: "inv1", itemName: "Cerveja Long Neck Heineken", type: "retorno", quantity: 80, eventId: "e4", eventName: "Label Night — House & Tech", date: "2025-02-01", confirmedBy: "Estoqueista A" },
  { id: "mv3", itemId: "inv3", itemName: "Água Mineral 500ml", type: "saida", quantity: 480, eventId: "e4", eventName: "Label Night — House & Tech", date: "2025-02-01", confirmedBy: "Estoqueista A" },
  { id: "mv4", itemId: "inv6", itemName: "Espumante Chandon", type: "saida", quantity: 90, eventId: "e1", eventName: "Formatura Colégio SP", date: "2025-01-15", confirmedBy: "Estoqueista B" },
  { id: "mv5", itemId: "inv2", itemName: "Vinho Tinto", type: "entrada", quantity: 120, date: "2025-01-20", notes: "Compra regular", confirmedBy: "Estoque Central" },
];

export const mockPurchaseOrders: PurchaseOrder[] = [
  { id: "po1", itemId: "inv5", itemName: "Energético Red Bull 250ml", quantity: 500, unitCost: 8.90, total: 4450, supplier: "Ambev Distribuidor SP", status: "pendente", eventId: "e1", requestedAt: "2025-03-01", deliveryDate: "2025-06-01" },
  { id: "po2", itemId: "inv1", itemName: "Cerveja Long Neck Heineken", quantity: 1200, unitCost: 5.50, total: 6600, supplier: "Ambev Distribuidor SP", status: "aprovado", eventId: "e2", requestedAt: "2025-02-20", deliveryDate: "2025-09-01" },
];

// ─────────────────────────────────────────────────────────────
// TICKETS
// ─────────────────────────────────────────────────────────────
export const mockTickets: Ticket[] = [
  {
    id: "tk1", protocol: "TK-2025-0045", clientName: "Ana Luiza Ferreira", clientId: "c1",
    channel: "whatsapp", category: "ingresso", status: "em_atendimento", priority: "alta",
    businessUnit: "angatu", eventId: "e1", eventName: "Formatura Colégio São Paulo",
    subject: "Quero transferir meu ingresso para minha mãe",
    messages: [
      { id: "m1", content: "Oi! Posso transferir meu ingresso para minha mãe?", isBot: false, isInternal: false, author: "Ana Luiza", createdAt: "2025-03-08T14:30:00" },
      { id: "m2", content: "Olá Ana! Transferências são permitidas até 48h antes do evento. Precisarei do nome completo e CPF da nova titular.", isBot: true, isInternal: false, author: "Bot GRPP", createdAt: "2025-03-08T14:30:05" },
      { id: "m3", content: "Nome: Maria Ferreira, CPF: 987.654.321-00", isBot: false, isInternal: false, author: "Ana Luiza", createdAt: "2025-03-08T14:35:00" },
    ],
    createdAt: "2025-03-08T14:30:00", updatedAt: "2025-03-08T14:35:00", slaMinutes: 120,
  },
  {
    id: "tk2", protocol: "TK-2025-0044", clientName: "Roberto Nunes", channel: "whatsapp",
    category: "data_evento", status: "resolvido", priority: "media",
    businessUnit: "angatu", eventId: "e1", eventName: "Formatura Colégio São Paulo",
    subject: "Qual a data exata da formatura?",
    messages: [
      { id: "m4", content: "Qual a data da formatura do colégio?", isBot: false, isInternal: false, author: "Roberto Nunes", createdAt: "2025-03-07T10:00:00" },
      { id: "m5", content: "Olá! A formatura está confirmada para 12/07/2025, às 20h, no Centro de Eventos WTC.", isBot: true, isInternal: false, author: "Bot GRPP", createdAt: "2025-03-07T10:00:10" },
    ],
    createdAt: "2025-03-07T10:00:00", updatedAt: "2025-03-07T10:00:10", resolvedAt: "2025-03-07T10:00:10", slaMinutes: 120, nps: 5,
  },
  {
    id: "tk3", protocol: "TK-2025-0046", clientName: "Mariana Souza", channel: "instagram",
    category: "buffet", status: "aberto", priority: "media",
    businessUnit: "grpp", eventId: "e2", eventName: "Formatura USP FFLCH",
    subject: "Tem opção vegetariana no cardápio?",
    messages: [
      { id: "m6", content: "Oi, o evento tem opção vegetariana no buffet?", isBot: false, isInternal: false, author: "Mariana Souza", createdAt: "2025-03-08T09:15:00" },
    ],
    createdAt: "2025-03-08T09:15:00", updatedAt: "2025-03-08T09:15:00", slaMinutes: 240,
  },
  {
    id: "tk4", protocol: "TK-2025-0043", clientName: "Pedro Alves", channel: "email",
    category: "pagamento", status: "escalado", priority: "alta",
    businessUnit: "angatu", eventId: "e1", eventName: "Formatura Colégio São Paulo",
    subject: "Cobrança duplicada no cartão",
    messages: [
      { id: "m7", content: "Fui cobrado duas vezes no cartão", isBot: false, isInternal: false, author: "Pedro Alves", createdAt: "2025-03-06T15:00:00" },
      { id: "m8", content: "[INTERNO] Escalado para financeiro — verificar com Zig", isBot: false, isInternal: true, author: "Atendente", createdAt: "2025-03-06T15:30:00" },
    ],
    createdAt: "2025-03-06T15:00:00", updatedAt: "2025-03-06T15:30:00", slaMinutes: 60,
  },
];

// ─────────────────────────────────────────────────────────────
// INVOICES
// ─────────────────────────────────────────────────────────────
export const mockServiceOrders: ServiceOrder[] = [
  { id: "os1", number: "OS-2025-001", eventId: "e1", eventName: "Formatura Colégio São Paulo", clientName: "Colégio São Paulo Ltda", businessUnit: "angatu", status: "aprovada", totalValue: 185000, createdAt: "2025-01-10", approvedAt: "2025-01-15" },
  { id: "os2", number: "OS-2025-002", eventId: "e2", eventName: "Formatura USP FFLCH", clientName: "USP — FFLCH", businessUnit: "grpp", status: "rascunho", totalValue: 310000, createdAt: "2025-02-20" },
  { id: "os3", number: "OS-2025-003", eventId: "e4", eventName: "Label Night House & Tech", clientName: "Ingresso Direto", businessUnit: "labels", status: "nf_emitida", totalValue: 95000, createdAt: "2025-01-05", approvedAt: "2025-01-08", invoiceId: "nf2" },
];

export const mockInvoices: Invoice[] = [
  {
    id: "nf1", number: "000.001.234", type: "NFS-e", status: "emitida",
    issueDate: "2025-01-20", clientName: "Colégio São Paulo Ltda",
    clientDocument: "12.345.678/0001-99", eventId: "e1", eventName: "Formatura Colégio SP",
    businessUnit: "angatu", taxPercent: 5, tax: 9250, totalValue: 185000, osId: "os1",
    services: [
      { description: "Produção de evento de formatura", quantity: 1, unitValue: 165000, total: 165000 },
      { description: "Locação de espaço e infraestrutura", quantity: 1, unitValue: 20000, total: 20000 },
    ],
  },
  {
    id: "nf2", number: "000.001.235", type: "NFS-e", status: "emitida",
    issueDate: "2025-02-03", clientName: "Ingresso Direto (Bilheteria)",
    clientDocument: "11.222.333/0001-44", eventId: "e4", eventName: "Label Night",
    businessUnit: "labels", taxPercent: 5, tax: 4750, totalValue: 95000,
    services: [
      { description: "Produção de evento de entretenimento", quantity: 1, unitValue: 95000, total: 95000 },
    ],
  },
  {
    id: "nf3", number: "RASCUNHO", type: "NFS-e", status: "pendente",
    issueDate: "2025-03-01", clientName: "USP — FFLCH",
    clientDocument: "63.025.530/0055-00", eventId: "e2", eventName: "Formatura USP FFLCH",
    businessUnit: "grpp", taxPercent: 5, tax: 15500, totalValue: 310000, osId: "os2",
    services: [
      { description: "Produção completa de formatura universitária", quantity: 1, unitValue: 310000, total: 310000 },
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// PROSPECTION
// ─────────────────────────────────────────────────────────────
export const mockProspects: ProspectScore[] = [
  {
    clientId: "c5", clientName: "TechCorp Eventos LTDA", score: 78, lastEvent: "2024-06-10",
    daysSinceLastContact: 273, eventsCount: 2, potential: "alto",
    suggestedChannel: "email",
    suggestedMessage: "Oi TechCorp! Já temos projetos incríveis para confraternização de final de ano. Posso apresentar?",
    contacted: false,
  },
  {
    clientId: "c6", clientName: "Mariana Costa", score: 45, lastEvent: "2022-12-05",
    daysSinceLastContact: 826, eventsCount: 1, potential: "medio",
    suggestedChannel: "whatsapp",
    suggestedMessage: "Oi Mariana! Que saudade! A GRPP está com projetos novos para 2025. Topo um papo?",
    contacted: false,
  },
  {
    clientId: "c7", clientName: "Felipe Santos", score: 70, lastEvent: undefined,
    daysSinceLastContact: 59, eventsCount: 0, potential: "alto",
    suggestedChannel: "linkedin",
    suggestedMessage: "Oi Felipe! Vi que você é da área de tech. A GRPP tem soluções premium para eventos corporativos.",
    contacted: true, contactedAt: "2025-01-10",
  },
];

export const mockGraphConnections: GraphConnection[] = [
  { source: "c1", target: "c3", weight: 2, type: "mesmo_evento" },
  { source: "c1", target: "c4", weight: 3, type: "mesmo_evento" },
  { source: "c2", target: "c5", weight: 1, type: "indicacao" },
  { source: "c5", target: "c6", weight: 2, type: "mesmo_diretor" },
];

// ─────────────────────────────────────────────────────────────
// DASHBOARD SUMMARY HELPERS
// ─────────────────────────────────────────────────────────────
export const dashboardSummary = {
  activeEvents: 3,
  upcomingEvents30d: 0,
  upcomingEvents60d: 1,
  upcomingEvents90d: 2,
  totalRevenueMTD: 280000,
  revenueChangePercent: 12.5,
  openTickets: 3,
  overdueTickets: 1,
  lowStockAlerts: 2,
  expiryAlerts: 1,
  pendingNFs: 1,
  pendingNFDays: 12,
  revenueByUnit: [
    { unit: "Angatu", value: 185000 },
    { unit: "GRPP", value: 310000 },
    { unit: "Labels", value: 95000 },
    { unit: "Corporativo", value: 0 },
  ],
  monthlyRevenue: [
    { month: "Set", angatu: 120000, grpp: 200000, labels: 80000, corporativo: 50000 },
    { month: "Out", angatu: 95000, grpp: 180000, labels: 95000, corporativo: 0 },
    { month: "Nov", angatu: 210000, grpp: 95000, labels: 60000, corporativo: 120000 },
    { month: "Dez", angatu: 80000, grpp: 130000, labels: 140000, corporativo: 85000 },
    { month: "Jan", angatu: 185000, grpp: 0, labels: 95000, corporativo: 0 },
    { month: "Fev", angatu: 0, grpp: 0, labels: 0, corporativo: 0 },
  ],
};
