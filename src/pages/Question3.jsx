import QuestionLayout from '../components/QuestionLayout'

// Edit this content to add your answer for Question 3
// Supports full Markdown syntax including code blocks with syntax highlighting
const questionContent = `## Executive Summary

We want to position Tempo as the default recommendation for ecosystem partners when their customers need stablecoin payment infrastructure.

Organic recommendation implies conviction that comes from clear differentiation of product, better partner economics, customer success, and minimal friction to implement. We will strive for the moment when a partner says "for stablecoin payments, use Tempo."

**Expected Outcome**: Within 6 months, majority of new customers within target partners ecosystem choose Tempo for their stablecoin payment flows, with partners voluntarily featuring Tempo in sales conversations, websites, and documentation.

---

## I. Ecosystem Bloat: Why "Supported" is not always "Recommended"

### Current State
Tempo's ecosystem partners, including wallets like MetaMask/Phantom, orchestration platforms like Bridge, PSPs, on/off-ramps like Moonpay and developer tools like Alchemy, support dozens of chains by design.

### What Drives Recommendation
Partners recommend chains when the following line up:
1. **Integration ease** Low maintenance, reliable, well-documented
2. **Partner economics** Increases revenue or reduces costs for the partner (Or both)
3. **Competitive advantage** Helps partners differentiate in their market
4. **Conviction** Clear, defensible positioning they can explain to customers

For payments, partners need payments-specific reasons to recommend.

---

## II. Tempo's Core Positioning: The Payments-First Blockchain

### Differentiated Thesis
Tempo is the first blockchain **designed for payments from inception**, with direct input from Stripe, Visa, Deutsche Bank, OpenAI, Shopify, and 40+ infrastructure partners. It is  **not** a general-purpose chain retrofitted for payments later.

### Three Pillars Partners Can Defend

**1. Architecture Built for Money Movement**
- Pay fees in USDC/USDT, not volatile tokens
- Payments don't compete with DeFi/NFT traffic
- Deterministic settlement for real-world transactions

**2. Built With Real Payment Companies**
- Design partners: Stripe, Visa, Mastercard, Deutsche Bank, UBS, Revolut, Shopify
- 80+ infrastructure partners across wallets, orchestration, compliance, interoperability
- Built from payments expertise, not crypto-native speculation

**3. End-to-End Economic Advantage**
- When both payer and payee use Tempo: fewer bridges, lower fees, faster settlement
- Benefits accrue to both sides of transaction
- Partners earn more when volume stays in their ecosystem

**Strategic Context:** This partner recommendation strategy complements direct enterprise sales to PSPs. When critical infrastructure partners (RPC providers like Alchemy, compliance tools like Chainalysis, stablecoin platforms like Bridge) support and recommend Tempo, they reduce integration friction for PSPs. Simultaneously, consumer-facing partners (wallets, on-ramps) adopting Tempo creates transaction volume and liquidity that validates Tempo's production readiness for enterprise workloads.

---

## III. Why Partners Should Actively Recommend Tempo

### For Wallets (MetaMask, Phantom, Privy)
**Problem**: Customers ask "which chain for payments?"
- **Tempo Value**: "Use Tempo, it's built only for payments"
- **Partner Benefit**: Higher wallet transaction volume, lower cost per transaction enables more micropayments viability
- **Differentiation**: "We recommend Tempo because it's purpose-built, not just supported"

### For Stablecoin Infrastructure (Bridge, Brale)
**Problem**: Customers need reliable infrastructure for stablecoin issuance and liquidity
- **Tempo Value**: Payment-optimized chain purpose-built for stablecoin transactions
- **Partner Benefit**: Stablecoins issued through their platforms gain Tempo's payment features (sub-second finality, dedicated lanes, payment metadata)
- **Differentiation**: "Our stablecoins run best on Tempo, the only chain built specifically for payments"

### For On/Off-Ramps (Moonpay, Ramp, Transak)
**Problem**: High cost and complexity of supporting 20+ chains for fiat–crypto conversion
- **Tempo Value**: Single payment-optimized chain reduces operational complexity
- **Partner Benefit**: Lower routing costs, higher customer satisfaction from predictable fees
- **Differentiation**: "We recommend Tempo for stablecoin payments because they have the lowest cost, fastest settlement"

### For PSPs & Embedded Finance (Stripe, Revolut, Mercury)
**Problem**: Customers want stablecoin payouts but existing chains are expensive and unreliable
- **Tempo Value**: Direct integration with payment-specific features (memos, reconciliation, privacy)
- **Partner Benefit**: Unlock new customer segments that are unfamiliar with stablecoin payouts
- **Differentiation**: "We use Tempo so you get payment-grade reliability and a fraction of the cost compared to existing chains"

---

## IV. Implementation Guide: Activating Partner Recommendations

We will activate partners in three waves over 6 months, starting with high-impact Tier 1 partners (wallets, Stripe ecosystem, developer infrastructure) who can validate the approach before scaling to the full ecosystem of 60+ partners.

### Segmentation & Prioritization

**Tier 1 (Launch First – 5 Partners)**
- 2 wallets: MetaMask, Phantom (highest volume, customer-facing)
- 2 Stripe ecosystem: Bridge (Stripe-owned stablecoin platform), Privy (Stripe-owned wallet infra)
- 1 infrastructure enabler: Alchemy (critical for all partners' technical success)

**Tier 2 (Month 2-3 – Additional Partners)**
- On/off-ramps: Moonpay, Ramp, Transak
- Stablecoin issuance: Brale, Agora

**Tier 3 (Month 4-6 – Scale to Full Ecosystem)**
- Expand to remaining 60+ partners across fraud/compliance, RPC, interoperability, analytics, and specialized tooling

### Rollout Timeline

**Weeks 1-6: Foundation & Tier 1 Launch**
- Weeks 1-2: Partner-facing positioning deck
- Weeks 3-4: Technical enablement package
- Weeks 5-6: Sales enablement + Tier 1 pilot launch (5 partners)

**Months 2-3: Tier 2 Scale**
- Onboard on/off-ramps and stablecoin issuers (5 partners)
- Iterate on programs based on Tier 1 feedback

**Months 4-6: Tier 3 Full Ecosystem**
- Scale to remaining partners using proven playbooks
- Full ecosystem activation

### Messaging & Enablement

**1. Partner-Facing Positioning Deck (Week 1-2)**
- "Why Tempo" one-pager
- Competitive positioning vs. 5 major chains
- Partner revenue/cost model showing Tempo advantage
- Customer success case studies (when available)

**2. Technical Enablement Package (Week 3-4)**
- Integration guides for each partner type
- Reference architectures (3 common flows)
- API documentation with payment-specific examples
- "Tempo vs. Alternatives" technical comparison

**3. Sales Enablement (Week 5-6)**
- Partner sales training (2 x 90-min sessions)
- "When to recommend Tempo" decision tree
- Objection handling playbook
- Co-branded customer-facing materials

**4. Ongoing Support**
- Dedicated Slack channel per partner for instant feedback loop
- Bi-weekly office hours for technical questions and demos (Preview new features to ecosystem first)
- Monthly business review showing impact metrics`

export default function Question3() {
  return (
    <QuestionLayout
      questionNumber={3}
      title="Question 3: Positioning Tempo as the #1 Partner-Recommended Chain"
      content={questionContent}
      prevQuestion={{ title: 'Question 2', href: '/question-2' }}
      nextQuestion={null}
    />
  )
}
