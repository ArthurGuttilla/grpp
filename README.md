# GRPP Command Center

Plataforma de Gestão Centralizada para Produtoras de Eventos.

## Módulos

| Módulo | Rota | Descrição |
|---|---|---|
| Dashboard | `/` | Visão consolidada da operação |
| CRM | `/crm` | Base de clientes com histórico |
| Diretores | `/diretores` | Relationship Tracker B2B |
| Eventos | `/eventos` | Ciclo de vida completo de eventos |
| Estoque | `/estoque` | Inteligência de abastecimento |
| Atendimento | `/atendimento` | Fila de tickets CS/CX |
| Financeiro | `/financeiro` | NF-e e ordens de serviço |
| Prospecção | `/prospeccao` | Grafo de conexões e fila priorizada |
| Oráculo | Widget (canto inferior direito) | Chatbot IA com Claude + Tropicalia |

## Setup

```bash
npm install
cp .env.local.example .env.local
# Edite .env.local com suas chaves
npm run dev
```

Acesse `http://localhost:3000`.

## Variáveis de Ambiente

```env
ANTHROPIC_API_KEY=sk-ant-...        # Obrigatório para o Oráculo
TROPICALIA_API_KEY=tr_...           # Opcional (camada semântica)
TROPICALIA_PROJECT=prj_grpp_command_center
```

## Deploy (Vercel)

```bash
npx vercel --prod
```

Configure as variáveis de ambiente no painel da Vercel:
`Settings → Environment Variables`

## Integração Tropicalia (Oráculo)

O Oráculo usa a arquitetura:

```
Fontes (Google Sheets, PostgreSQL, Zig, Kamino)
  ↓
Tropicalia Sync + Entity Extraction
  ↓
Tropicalia Search API (busca híbrida neural + keyword)
  ↓
Claude (claude-sonnet-4-6) via Anthropic API
  ↓
Interface do Oráculo
```

Para configurar o MCP Server da Tropicalia:

```json
{
  "mcpServers": {
    "tropicalia": {
      "command": "npx",
      "args": ["-y", "tropicalia-mcp"],
      "env": {
        "TROPICALIA_API_KEY": "tr_xxx",
        "TROPICALIA_PROJECT": "prj_grpp_command_center"
      }
    }
  }
}
```
