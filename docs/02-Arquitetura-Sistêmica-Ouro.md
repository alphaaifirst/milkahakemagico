# Arquitetura de Sistemas - Milk Shake Mágico (Modo Ouro)

## 1. Stack Tecnológica

Para garantir a performance e a inteligência solicitada, a arquitetura será baseada no **Next.js 14+** (App Router).

* **Frontend/BFF**: Next.js (Server Components para SEO e Client Components para interatividade do chat).
* **Inteligência Artificial**:
  * **Core**: Google Gemini Pro (via ADK/BMAD).
  * **Orquestração**: Shakyla Agent System (BMB Process).
* **Banco de Dados/CRM**: Integração com API GlowPOS + Supabase (para persistência de sessões de chat e metadados de geolocalização).
* **Estilização**: Tailwind CSS com Design System "Surreal" (Glassmorphism e Glow effects).

---

## 2. Fluxo de Direcionamento Geográfico

```mermaid
graph TD
    A[Usuário entra no Site] --> B{Geolocalização}
    B -->|Permitido| C[Identificar Loja mais próxima via Haversine Formula]
    B -->|Negado| D[Solicitar CEP/Endereço]
    D --> C
    C --> E[Setar Cookie: 'storeOrigin']
    E --> F[Exibir Cardápio da Unidade]
```

---

## 3. Arquitetura da Agente Shakyla

A Shakyla não é um script estático, mas um **Agentic Workflow**:

1. **Camada de Conectividade**: WhatsApp/Instagram/Web -> Gateway (OpenClaw/GlowPOS Integration).
2. **Camada de Inteligência (Brain)**:
    * **Contexto Estático**: Prompt Mestre + Script de Abordagem.
    * **Contexto Dinâmico**: Chamada de API para histórico de pedidos e status do clima local.
3. **Camada Pró-ativa (Growth Engine)**:
    * Um Cron Job/Edge Function no Next.js varre o CRM diariamente.
    * Identifica disparadores (Aniversário, Churn > 30d).
    * Envia o "Lead" para a Shakyla formular a proposta personalizada.

---

## 4. Integração de Dados (API First)

* **GET /api/inventory/{store_id}**: Retorna estoque em tempo real.
* **POST /api/orders**: Envia pedido para o PDV da loja específica.
* **GET /api/crm/inactive-customers**: Lista clientes para campanhas de reativação.

---

## 5. Estratégia de Deployment

* **Ambiente**: Vercel (Edge Functions para baixa latência em Capanema-PA).
* **CI/CD**: Github Actions validando conformidade BMAD.
