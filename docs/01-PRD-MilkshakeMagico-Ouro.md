# PRD - Projeto Milk Shake Mágico (Modo Ouro)

## 1. Visão Geral do Produto

O **Milk Shake Mágico** é uma plataforma de e-commerce de alta performance, projetada para transcender a simples venda de produtos. O sistema integra duas unidades físicas em Capanema-PA em uma infraestrutura digital única e inteligente, orquestrada por um agente de IA de nível enterprise (Shakyla).

### Objetivos Principais

* **Unificação Digital**: Centralizar a operação das duas lojas (Rua 3 de Maio e filial) em um único ponto de venda online.
* **Logística Inteligente**: Direcionamento automático de pedidos baseada em geolocalização e opção de retirada híbrida.
* **Growth Automático**: Utilizar IA proativa para aumentar o LTV (Lifetime Value) e reativar clientes churned através de CRM inteligente.

---

## 2. Personas e Público-Alvo

* **Clientes (Capanema-PA)**: Pessoas em busca de uma experiência gastronômica "surreal" com conveniência.
* **Gerentes das Filiais**: Precisam de visibilidade clara dos pedidos direcionados à sua unidade.
* **Shakyla (Agente IA)**: Atua como a vendedora, gerente de suporte e especialista em growth.

---

## 3. Requisitos Funcionais (EPICS)

### [EPIC 01] E-commerce Multi-Tenant Geográfico

* **RF01.1**: Seleção automática de loja por proximidade (Geofencing/Address Matching).
* **RF01.2**: Seletor manual de unidade para retirada (Takeaway).
* **RF01.3**: Catálogo sincronizado com disponibilidade por unidade.

### [EPIC 02] Agente de IA "Shakyla" (Omnichannel & Proativo)

* **RF02.1**: Atendimento 1:1 via WhatsApp, Instagram e Web Chat.
* **RF02.2**: Integração com API de CRM (GlowPOS) para histórico de compras.
* **RF02.3**: **Módulo de Growth Proativo**:
  * Disparo de ofertas após 30 dias de inatividade.
  * Campanhas de aniversário automatizadas.
  * Sugestão de "Promoções de Baixo Movimento" baseadas em horário e clima (ex: Chuva ou horários de vale).

### [EPIC 03] Checkout e Pagamento

* **RF03.1**: Integração com gateways de pagamento locais.
* **RF03.2**: Cálculo de taxa de entrega dinâmico por raio de distância da loja selecionada.

---

## 4. Requisitos Não Funcionais

* **Performance**: Carregamento em < 1.5s (Next.js SSR/ISR).
* **Omnichannel**: Consistência de personalidade da Shakyla em todos os canais.
* **Escalabilidade**: Preparado para adicionar novas unidades no Pará sem refatoração de código.

---

## 5. Critérios de Sucesso

* Conversão de vendas via Shakyla > 15%.
* Redução de 20% no tempo de resposta de suporte.
* Aumento da recorrência de clientes (LTV) através das campanhas proativas de CRM.
