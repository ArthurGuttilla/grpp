import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

// Tropicalia Search API integration
async function searchTropicalia(query: string): Promise<{ chunks: string[]; sources: string[] }> {
  const apiKey = process.env.TROPICALIA_API_KEY;
  const projectId = process.env.TROPICALIA_PROJECT || "prj_grpp_command_center";

  if (!apiKey) {
    // Return mock context when Tropicalia is not configured
    return {
      chunks: [getMockContext(query)],
      sources: ["Base de dados interna GRPP (mock)"],
    };
  }

  try {
    const response = await fetch("https://api.tropicalia.dev/v1/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        project: projectId,
        query,
        strategy: "hybrid",
        limit: 30,
        generate_answer: true,
        expand_query: true,
        include_sources: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`Tropicalia API error: ${response.status}`);
    }

    const data = await response.json();
    const chunks: string[] = (data.results || []).map((r: { content: string }) => r.content).filter(Boolean);
    const sourcesSet = new Set<string>(
      (data.results || []).map((r: { source?: string }) => r.source).filter(Boolean) as string[]
    );
    const sources: string[] = Array.from(sourcesSet);

    return { chunks, sources };
  } catch (error) {
    console.error("Tropicalia search error:", error);
    return {
      chunks: [getMockContext(query)],
      sources: ["Base de dados interna GRPP"],
    };
  }
}

// Mock context for development (when Tropicalia is not configured)
function getMockContext(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("estoque") || q.includes("cerveja") || q.includes("bebida") || q.includes("venc")) {
    return `
DADOS DE ESTOQUE (planilha-estoque.xlsx, atualizado em 10/02/2025):
- Cerveja Long Neck Heineken 330ml (BEB-001): 2.400 un em estoque, mínimo 500, custo R$5,50/un. Vence: 01/08/2025.
- Vinho Tinto Santa Carolina 750ml (BEB-002): 180 garrafas, mínimo 50, custo R$28/un.
- Água Mineral 500ml (BEB-003): 1.200 un, mínimo 300.
- Energético Red Bull 250ml (BEB-005): 85 un — ABAIXO DO MÍNIMO (200 un). Vence: 10/04/2025.
- Espumante Chandon 750ml (BEB-006): 300 garrafas, mínimo 60.
- Vodka Absolut 1L (BEB-007): 40 garrafas — giro baixo (última movimentação: 01/06/2024).

Consumo médio histórico (formaturas universitárias):
- Cerveja Long Neck: 680 un por evento de 1.000 pessoas
- Vinho Tinto: 65 garrafas por evento 70% feminino
- Espumante: 90 garrafas em formaturas (brinde)

Última movimentação Label Night (01/02/2025): saída 720 cervejas, retorno 80 un. Consumo real: 640 un.
`;
  }

  if (q.includes("cliente") || q.includes("formand") || q.includes("crm") || q.includes("contato")) {
    return `
DADOS DE CRM (planilha-clientes.xlsx, atualizado em 08/03/2025):
Total de clientes: 7 cadastrados
- Ativos: 4 (Ana Luiza Ferreira, Carlos Andrade, Beatriz Oliveira, Ricardo Matos)
- Ex-clientes: 2 (TechCorp Eventos LTDA — 273 dias sem contato, Mariana Costa — 826 dias sem contato)
- Prospectos: 1 (Felipe Santos)

Formandos universitários sem retorno corporativo:
- Mariana Costa (formanda GRPP 2022): sem contato desde dez/2022 (826 dias). Score de reativação: 45.
- Beatriz Oliveira (formanda GRPP 2025): em andamento, evento USP FFLCH contratado.

Clientes com origem universitária no segmento corporativo: 2/3 (67%) — Carlos Andrade e Felipe Santos.
`;
  }

  if (q.includes("diretor") || q.includes("follow") || q.includes("contato") || q.includes("parceiro")) {
    return `
DADOS DE DIRETORES (tabela PostgreSQL 'directors', atualizado em 10/03/2025):
- João Silva (Colégio São Paulo) — Ativo, 8 eventos, último contato: 20/01/2025 (49 dias atrás)
- Patrícia Rocha (USP FFLCH) — Ativa, 5 eventos, último contato: 10/12/2024 (90 dias atrás) — ALERTA FOLLOW-UP
- Marcos Vieira (Banco Itaú) — Inativo, 3 eventos, último contato: 01/10/2024 (160 dias atrás) — ALERTA FOLLOW-UP
- Fernanda Lima (ETEC Centro) — Em prospecção, 2 eventos, último contato: 28/02/2025 (10 dias atrás)

Diretores há mais de 60 dias sem contato: Patrícia Rocha (90 dias) e Marcos Vieira (160 dias).
`;
  }

  if (q.includes("nota fiscal") || q.includes("nf") || q.includes("financeiro") || q.includes("faturamento") || q.includes("receita")) {
    return `
DADOS FINANCEIROS (relatório Kamino + tabela nf, atualizado em 01/03/2025):
NFs Emitidas: 2 no período
- NFS-e 000.001.234 (Colégio São Paulo) — R$185.000 — Angatu — Emitida em 20/01/2025
- NFS-e 000.001.235 (Label Night) — R$95.000 — Labels — Emitida em 03/02/2025

NFs Pendentes: 1
- NFS-e RASCUNHO (USP FFLCH, R$310.000) — aguardando aprovação da OS-2025-002

Faturamento por unidade (Jan–Mar 2025):
- Angatu: R$185.000
- GRPP: R$0 emitido (R$310.000 em pipeline)
- Labels: R$95.000
- Corporativo: R$0

Faturamento do último trimestre (Out–Dez 2024):
- Angatu: R$385.000
- GRPP: R$405.000
- Labels: R$295.000
- Corporativo: R$205.000
`;
  }

  if (q.includes("evento") || q.includes("formatura") || q.includes("ingresso")) {
    return `
DADOS DE EVENTOS (tabela PostgreSQL 'events', atualizado em 10/03/2025):
Eventos ativos: 3
- Formatura Colégio São Paulo 2025 (Angatu): 12/07/2025 — 280/350 confirmados — Em Planejamento — Receita R$185.000
- Formatura USP FFLCH Letras 2025 (GRPP): 20/09/2025 — 410/500 confirmados — Contratado — Receita R$310.000
- Festa Corporativa Itaú (Corporativo): 05/12/2025 — Em Prospecção

Próximo evento: Formatura Colégio SP em 123 dias (12/07/2025).
Ingressos vendidos (Zig): 280 de 350 (80% de ocupação).

Evento com mais de 70% público feminino: Formatura USP FFLCH (68% feminino). Nota: próximo dos 70%.
Evento Label Night (01/02/2025): 1.150/1.200 presentes, público 40%F/60%M.
`;
  }

  // Default context
  return `
VISÃO GERAL DO COMMAND CENTER GRPP (10/03/2025):
Unidades de negócio: Angatu (formaturas colegiais), GRPP (formaturas universitárias), Labels (festas), Corporativo.
Eventos ativos: 3. Receita pipeline: R$590.000.
Alertas críticos: Red Bull abaixo do estoque mínimo, 1 NF pendente de emissão, 2 diretores sem contato há +60 dias.
Clientes cadastrados: 7 (4 ativos, 2 ex-clientes, 1 prospecto).
Tickets CS abertos: 3 (1 urgente — cobrança duplicada).
`;
}

const SYSTEM_PROMPT = `Você é o Oráculo — o analista de dados interno da GRPP Eventos. Sua função é responder perguntas sobre a operação da empresa em linguagem natural, de forma clara, objetiva e profissional.

A GRPP é uma produtora de eventos com 4 unidades: Angatu (formaturas colegiais), GRPP (formaturas universitárias), Labels (festas) e Corporativo.

Diretrizes:
1. Sempre cite a fonte dos dados (ex: "com base na planilha de estoque", "segundo os dados do CRM").
2. Responda em português do Brasil.
3. Seja direto e objetivo — use bullets e números quando cabível.
4. Se não tiver dados suficientes, diga claramente e sugira onde o dado pode ser encontrado.
5. Nunca invente dados. Use apenas o contexto fornecido.
6. Para perguntas de follow-up, lembre do contexto da conversa anterior.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message?.trim()) {
      return NextResponse.json({ error: "Mensagem vazia" }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY não configurada. Adicione ao arquivo .env.local." },
        { status: 500 }
      );
    }

    // 1. Retrieve context from Tropicalia
    const { chunks, sources } = await searchTropicalia(message);
    const contextBlock = chunks.length > 0
      ? `\n\n<contexto_tropicalia>\n${chunks.join("\n\n")}\n</contexto_tropicalia>`
      : "";

    // 2. Build message history for Claude
    const anthropic = new Anthropic({ apiKey });

    const messages: Anthropic.MessageParam[] = [
      // Previous conversation (last 10 turns)
      ...((history || []).slice(-10) as { role: "user" | "assistant"; content: string }[]).map(
        (h: { role: "user" | "assistant"; content: string }) => ({
          role: h.role,
          content: h.content,
        })
      ),
      // Current message with context
      {
        role: "user",
        content: `${message}${contextBlock}`,
      },
    ];

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const answer = response.content[0].type === "text" ? response.content[0].text : "";

    return NextResponse.json({
      answer,
      sources,
    });
  } catch (error) {
    console.error("Oracle API error:", error);
    return NextResponse.json(
      { error: "Erro ao processar a pergunta. Verifique a configuração da API." },
      { status: 500 }
    );
  }
}
