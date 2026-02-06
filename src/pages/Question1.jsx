import { useState } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const tabs = [
  { id: 'part-a', label: 'Part A' },
  { id: 'part-b', label: 'Part B' },
]

const partAContent = `## Segment Analysis & Ranking

**Recommendation:** Focus initial GTM efforts on PSPs, expand to neobanks with proven regulatory and operational track record, then scale adoption to emerging platforms and developer tools.

## Summary: Segment Ranking

1. **Payment Service Providers** - Fastest path to sustained volume, strongest network effects, highest strategic signaling value
2. **Regional Neobanks (Emerging Markets)** - Strategically important long-term, but gated by regulatory clarity
3. **AI & Developer Infrastructure Companies** - Unique use cases with programmable micropayments, validated by design partners Anthropic, OpenAI, and fast-growing market (30%+ CAGR)

| **Segment** | **Need & Why** | **Size & Accessibility** | **Key Considerations** | **Rank** |
|-------------|----------------|--------------------------|------------------------|----------|
| **Payment Service Providers (PSPs)** | **Problem:** High settlement costs, 2-5 day settlement times, FX volatility, liquidity fragmentation across corridors<br/><br/>**Why Stablecoins:** Instant settlement, predictable fees, transparent FX, 24/7 availability. Tempo's gas sponsorship + dedicated lanes eliminate user-facing blockchain friction while maintaining compliance infrastructure PSPs require | **Market Size:** PSP market revenue $87.16B (2025) → $140.91B (2034) at 5.48% CAGR<br/>Cross-border payment flows ~$190T annually with B2B representing 60-73% of volume<br/><br/>**Accessibility:** HIGH - Tempo has existing partnerships (Visa, Mastercard, Klarna, Revolut, Payoneer in ecosystem). Technical sophistication enables fast integration. Single integration = millions of end users<br/><br/>**Sources:** Market Research Future (MRFR) 2025; Cerutti, Firat & Hengge, IMF Working Paper 2025/120; Fortune Business Insights 2025| **Technical:** Must integrate with existing payment stack, require production-grade uptime (99.99%+), need deterministic gas costs<br/><br/>**Regulatory:** High scrutiny, require shared compliance infrastructure, regional complexities<br/><br/>**Commercial:** Require enterprise SLAs, demand cost certainty, long procurement but sticky once deployed | **#1** |
| **Regional Neobanks & Digital Banks (Emerging Markets)** | **Problem:** Correspondent banking de-risking, FX volatility on local currency pairs, high account costs, limited access to USD liquidity<br/><br/>**Why Stablecoins:** Direct USD access without correspondent relationships, treasury efficiency through on-chain liquidity, instant cross-border settlement for customers| **Market Size:** Asia-Pacific cross-border payments $160B (2024) growing at 9.4% CAGR<br/>Global developing country remittances $685B annually (Africa $96B, LATAM $165B)<br/>Neobanks: Nubank 118M+ customers, Revolut 52M+<br/><br/>**Accessibility:** MEDIUM - Tempo has Nubank, Revolut in ecosystem. Strong need but conservative procurement<br/><br/>**Sources:** Mordor Intelligence 2025; World Bank Migration Brief 2024; Nubank Q1 2025 Report; Revolut 2024 Annual Report | **Technical:** Integration with core banking systems, must meet bank-grade security/audit requirements, need local rail connectivity<br/><br/>**Regulatory:** HIGHEST scrutiny - banks face strictest oversight, require clear regulatory standing in each jurisdiction, need central bank approval in some markets<br/><br/>**Commercial:** Strategic long-term relationships but long sales cycles. High internal governance hurdles | **#2** |
| **AI & Developer Infrastructure Companies** | **Problem:** Need programmable, API-triggered payments at massive scale for usage-based billing. Current payment rails too expensive for micropayments ($0.001-$10 transactions). Settlement delays create cash flow issues. Manual payment orchestration doesn't scale with API call volumes<br/><br/>**Why Stablecoins:** Programmable money for automated payments triggered by code. Sub-cent transaction capability. Instant settlement enables real-time billing. Smart contract automation reduces payment operations overhead. | **Market Size:** AI API market $44B (2025) → $179B (2030) at 32% CAGR<br/>SaaS market $316B (2025). Developer infrastructure growing 16-22% CAGR<br/><br/>**Accessibility:** HIGH - Tempo has Anthropic, OpenAI as design partners (validation of use case)<br/><br/>**Sources:** MarketsandMarkets AI API Market 2025; Fortune Business Insights SaaS Report 2025; Mordor Intelligence Software Development Tools 2025 | **Technical:** Must integrate with existing billing systems, metering infrastructure, and developer APIs. Need sub-second finality for real-time use cases.<br/><br/>**Regulatory:** Lower scrutiny than financial services (B2B API payments, not consumer money movement).<br/><br/>**Commercial:** Faster sales cycles, technical buyers, clear ROI. | **#3** |

---

## Prioritization Rationale

### Why PSPs Are #1 Priority

**Speed to Volume:**
- Single PSP integration distributes Tempo to millions of consumers/merchants indirectly
- Existing partnerships with Visa, Mastercard, Revolut, Klarna, Payoneer provide warm leads
- Technical sophistication can lead to faster implementation than legacy banks

**Network Effects:**
- PSP adoption validates Tempo as production-grade payments infrastructure
- Creates reference customers that accelerate platform and neobank adoption
- Quality of these initial partners signals legitimacy to entire industry

**Strategic Alignment:**
- Tempo's gas sponsorship eliminates the concern of passing gas costs to end users
- Protocol-level compliance and privacy infrastructure matches PSP regulatory requirements
- Dedicated payment lanes address throughput needs and queuing concerns

### Why Emerging Market Neobanks Are #2

**Long-Term Strategic Value:**
- Massive underserved markets in Africa, LATAM, and Asia
- High growth potential, i.e. Nubanks growth YoY

**Current Barriers:**
- Regulatory uncertainty in many jurisdictions delays adoption
- Conservative risk posture requires extensive proven track record

### Why AI & Developer Infrastructure Companies Are #3

**Unique and Novel Use Cases:**
- PSPs move money between people/businesses (merchant acquiring, remittances)
- AI/Agentic Commerce needs micropayments triggered by code
- Different pain points: API-level automation, sub-cent economics, real-time settlement for usage billing

**Using the Technical Advantage of Stablecoins:**
- **Sub-cent transactions:** Credit cards uneconomical <$1. Stablecoins can handle $0.001
- **Programmability:** Smart contracts automate payment logic
- **Real-time settlement and low overhead:** Enable pay-as-you-go and code-triggered payments

**Current Barriers:**
- Agentic commerce transaction volume remains speculative vs. proven use cases
- Existing pricing models (tiered/bundled credits) don't require micropayment rails yet`

const partBContent = `## Segment #1: Payment Service Providers

### Targeting Summary & Rationale

**1. Airwallex:** Fast Mover, High Momentum, recent publicity and raise

**2. Currencycloud:** Leverages Visa, Institutional Familiarity

**3. Thunes:** Slowest Mover, Biggest Opportunity

---

| **Company** | **Why Ideal Initial Customer** | **Key Metrics & Pain Points** | **Targeting Strategy** | **Priority** |
|-------------|-------------------------------|-------------------------------|------------------------|--------------|
| **Airwallex** | **Scale:** Processes payments in 150+ countries, 150K+ business customers. Raised $1B+ valuation $8B+<br/><br/>**Positioning:** "Global payment platform for SMBs" with multi-currency accounts, international transfers, payment acceptance. Growing 40%+ YoY<br/><br/>**Problem:** Caught between larger incumbents. Need differentiation "better for cheaper" value proposition.<br/><br/>**Why Now:** Expanding to US market and needs infrastructure that scales globally. US competitors have home advantage<br/><br/>**Why #1:** Fastest mover, growth-stage company, venture-backed, seeking innovation, urgent competitive pressure<br/><br/>**Sources:** Industry reports | **Current Costs:** Uses correspondent banking + card networks, pricing similar to competitors. Take rates 2-3%<br/><br/>**Strategic Vulnerability:** Mid-market squeeze, relatively new entrant into an established marketplace<br/><br/>**Differentiation Opportunity:** One of the first major PSPs offering stablecoin-native settlement at scale<br/><br/>**Target Customers:** SMBs doing $1-50M annually in cross-border commerce | **Entry Point:** "You're growing 40%+ but still the new kid on the block. You need a moat - we give you cost + speed they can't match."<br/><br/>**Value Proposition:** Stablecoins let Airwallex settle cross-border payments instantly at 40-60% lower cost, giving them the competitive edge they need against Stripe and Wise.<br/><br/>**Pilot Design:** Target e-commerce exporters in Australia/Singapore selling to US/EU. 100 merchants, not more than $50M monthly volume, 60-day pilot<br/><br/>**Timeline:** 6-9 months (fastest enterprise deal cycle) | **#1** |
| **Currencycloud (Visa)** | **Scale:** Powers 500+ fintech/banks with cross-border infrastructure. Processes $200B+ annually. Acquired by Visa for $700M (2021)<br/><br/>**Positioning:** "B2B2C cross-border infrastructure" providing white-label payment rails for other fintechs/banks who don't want to build<br/><br/>**Problem:** Customers want modern rails while remaining tied to Currencycloud's established legacy infrastructure<br/><br/>**Why Now:** CurrencyCloud's B2B clients demand lower cross-border payment costs and faster settlement, forcing incumbents to adapt or face churn<br/><br/>**Why #2:** Massive distribution leverage, Visa has mandate to innovate in digital payments, institutional support once convinced. Faster than pure enterprise sales because Currencycloud unit operates semi-independently<br/><br/>**Sources:** Industry knowledge | **Current Costs:** Forced to use traditional rails where possible, settlement 24-48hrs<br/><br/>**Strategic Vulnerability:** Customers (neobanks, platforms) looking for alternatives<br/><br/>**Distribution Leverage:** Massive - one integration and 100s of downstream fintechs/banks adopting Tempo<br/><br/>**Competitive Pressure:** Acquisitions in the space signals infrastructure consolidation | **Entry Point:** "Your customers want alternatives to traditional rails. We give you non-card settlement infrastructure with no change to your institutional grade reliability."<br/><br/>**Value Proposition:** Currencycloud to offer card-based AND stablecoin settlement. Cost reduction for B2B flows and competitive response to industry consolidation<br/><br/>**Pilot Design:** Select 3-5 Currencycloud customers, mid-size neobanks, processing $100M+ annually each. 90-day pilot<br/><br/>**Timeline:** 6-12 months pending, but strategic priority | **#2** |
| **Thunes** | **Scale:** $9.2B quarterly payment volume (2025), ~$37B annualized, 50% YoY growth<br/><br/>**Positioning:** "Emerging markets last-mile specialist" connecting 100+ countries, focuses on difficult corridors (Africa, SE Asia, LatAm)<br/><br/>**Problem:** Building in markets where correspondent banking costs 7-10% and banks are de-risking<br/><br/>**Why Now:** Record growth (50% YoY), urgent need for scalable infrastructure. Competitive pressure from competition with better cost structures<br/><br/>**Why #3:** Emerging market focus and more regulatory complexity than Airwallex/Currencycloud. Best to approach after establishing track record with developed-market PSPs<br/><br/>**Sources:** FinTech Magazine 2025 | **Current Costs:** Relies on local bank partnerships with high fixed costs and fragmented settlement<br/><br/>**Strategic Vulnerability:** Risk of growing faster than they can sign new banking partners. Nigeria, Kenya, Indonesia corridors hitting capacity constraints<br/><br/>**Problem:** Bottleneck in the most in-demand transfer corridors, subject to high FX risks<br/><br/>**Stablecoin Fit:** Emerging markets have the highest correspondent banking costs, lowest banking infrastructure quality | **Entry Point:** "You've cracked emerging market distribution, now settlement infrastructure is your bottleneck."<br/><br/>**Value Proposition:** Position as settlement infrastructure upgrade, not replacement, with instant settlement, 60% cost reduction, scalable rails<br/><br/>**Pilot Design:** Single high-volume corridor where they have urgent needs: for example, UAE→Philippines, target $100M monthly volume, 90-day pilot<br/><br/>**Timeline:** 9-12 months | **#3** |`

export default function Question1() {
  const [activeTab, setActiveTab] = useState('part-a')

  const renderMarkdown = (content) => (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <SyntaxHighlighter
                style={oneDark}
                language={match[1]}
                PreTag="div"
                className="!rounded-lg !my-6"
                {...props}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            )
          },
          table({ children }) {
            return (
              <div className="table-wrapper">
                <table>{children}</table>
              </div>
            )
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )

  return (
    <div className="animate-slide-up">
      {/* Breadcrumb */}
      <nav className="mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link
              to="/"
              className="text-tempo-gray-500 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white transition-colors"
            >
              Home
            </Link>
          </li>
          <li className="text-tempo-gray-400 dark:text-tempo-gray-600">/</li>
          <li className="text-tempo-gray-900 dark:text-white font-medium">
            Question 1
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-tempo-gray-900 dark:text-white text-balance">
          Question 1: Customer Segment Prioritization
        </h1>
      </header>

      {/* Tabs */}
      <div className="mb-6 border-b border-tempo-gray-200 dark:border-tempo-gray-800">
        <nav className="flex gap-1" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-tempo-gray-900 dark:border-white text-tempo-gray-900 dark:text-white'
                  : 'border-transparent text-tempo-gray-500 dark:text-tempo-gray-400 hover:text-tempo-gray-700 dark:hover:text-tempo-gray-300 hover:border-tempo-gray-300 dark:hover:border-tempo-gray-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <article className="card mb-12">
        {activeTab === 'part-a' && renderMarkdown(partAContent)}
        {activeTab === 'part-b' && renderMarkdown(partBContent)}
      </article>

      {/* Navigation */}
      <nav className="flex items-center justify-between pt-6 border-t border-tempo-gray-200 dark:border-tempo-gray-800">
        <Link
          to="/"
          className="flex items-center gap-2 text-tempo-gray-600 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white transition-colors group"
        >
          <svg
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          <span className="text-sm font-medium">Back to Home</span>
        </Link>

        <Link
          to="/question-2"
          className="flex items-center gap-2 text-tempo-gray-600 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white transition-colors group"
        >
          <span className="text-sm font-medium">Question 2</span>
          <svg
            className="w-5 h-5 group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </nav>
    </div>
  )
}
