import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function Logos({ dark = false }) {
  return (
    <div className="absolute top-4 right-4">
      {/* Tempo Logo */}
      <div className={`w-8 h-8 rounded flex items-center justify-center ${dark ? 'bg-white' : 'bg-tempo-black'}`}>
        <span className={`font-bold text-lg ${dark ? 'text-tempo-black' : 'text-white'}`}>T</span>
      </div>
    </div>
  )
}

const slides = [
  {
    id: 0,
    type: 'title',
    title: 'TEMPO x AIRWALLEX',
    subtitle: 'Stablecoin Infrastructure for Global Payments',
  },
  {
    id: 1,
    type: 'content',
    title: 'The PSP Payout Problem',
    content: `### Current Cross-Border Payout Challenges

**Customers face expensive, slow payouts:**

- **High costs**: $10-40 per transaction + 0.1-4% FX spreads = up to 4%+ total cost
- **Slow settlement**: 3-5 business days constrained by banking hours and holidays
- **Operational friction**: Failed transfers, reconciliation overhead, pre-funding requirements
- **Currency risk**: Recipients lose value during settlement delays in volatile markets

**Impact on Airwallex:**
- Customer churn from payment friction
- Support costs from failed/delayed payments
- Competitive pressure from fintech players offering instant payouts
- Working capital tied up to support pre-funded corridors`,
  },
  {
    id: 2,
    type: 'content',
    title: "Tempo's Value Proposition",
    content: `### Instant, Low-Cost Global Payouts via Stablecoins

**Transform your payout economics:**

| Traditional Rails | Tempo Stablecoin Rails |
|------------------|------------------------|
| 3-5 days settlement¹ | **Seconds settlement¹** |
| 1-4%+ total cost¹ | **0.1-0.4% cost (60-80% reduction)¹** |
| Bank hours only | **24/7/365 availability¹** |
| Opaque reconciliation | **On-chain transparency¹** |
| Currency volatility | **Dollar-stable payouts¹** |

**Why Tempo specifically?**
- **Enterprise infrastructure**: Tempo partners (BVNK, Bridge, ZeroHash) to handle custody, liquidity, licensing
- **Built to abstract complexity**: Embedded wallets hide blockchain from end users
- **Regulatory clarity**: Post-GENIUS Act compliance framework in place
- **Paradigm & Stripe backing**: Institutional-grade credibility, robust funding ~$500M`,
  },
  {
    id: 3,
    type: 'content',
    title: 'Implementation Roadmap',
    content: `### 4-Step Path to Launch

**Phase 1: Validate (Weeks 1-2)**
- Identify highest-friction corridor (e.g., AUS → Philippines, Nigeria, Brazil)
- Model economics with real, anonymized transaction data
- Select segment of merchants frustrated with current delays

**Phase 2: Integrate (Weeks 3-4)**
- API integration with Tempo infrastructure partners (as little as 2 weeks)
- Code stablecoin payout option alongside existing rails
- Set up reconciliation and treasury workflows

**Phase 3: Pilot (Weeks 5-12)**
- Pilot with 100-500 merchants in target corridor
- Run parallel to traditional payouts to build confidence
- Measure: cost savings, settlement speed, merchant satisfaction, support volume

**Phase 4: Scale (Month 4+)**
- Operationalize across finance, ops, support, compliance teams
- Train support on stablecoin payout troubleshooting
- Expand to additional corridors and merchant segments

### Risk Mitigation Built In
- Dual-rail approach, where traditional payouts remain available
- Gradual rollou from single corridor → multi-corridor
- Clear success metrics at each gate
- Fallback plan to pause/reverse if adoption does not hit targets`,
  },
]

export default function Slideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const slide = slides[currentSlide]
  const isTitleSlide = slide.type === 'title'

  return (
    <div>
      {/* Slide container */}
      <div
        className={`relative rounded-lg border min-h-[500px] flex flex-col ${
          isTitleSlide
            ? 'bg-tempo-black dark:bg-tempo-black border-tempo-gray-800'
            : 'bg-tempo-gray-100 dark:bg-tempo-gray-800 border-tempo-gray-200 dark:border-tempo-gray-700'
        }`}
      >
        {/* Logos */}
        <Logos dark={isTitleSlide} />

        {/* Slide content */}
        {isTitleSlide ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
              {slide.title}
            </h1>
            <p className="text-lg sm:text-xl text-tempo-gray-400">
              {slide.subtitle}
            </p>
          </div>
        ) : (
          <div className="flex-1 p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-tempo-gray-900 dark:text-white mb-6 text-center">
              {slide.title}
            </h2>
            <div className="slide-content max-w-3xl mx-auto">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{slide.content}</ReactMarkdown>
            </div>
          </div>
        )}

        {/* Navigation arrows */}
        <button
          onClick={goToPrev}
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
            isTitleSlide
              ? 'bg-tempo-gray-900 border-tempo-gray-700 text-tempo-gray-400 hover:text-white hover:border-tempo-gray-500'
              : 'bg-white dark:bg-tempo-gray-900 border-tempo-gray-200 dark:border-tempo-gray-700 text-tempo-gray-600 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white hover:border-tempo-gray-400 dark:hover:border-tempo-gray-500'
          }`}
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button
          onClick={goToNext}
          className={`absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
            isTitleSlide
              ? 'bg-tempo-gray-900 border-tempo-gray-700 text-tempo-gray-400 hover:text-white hover:border-tempo-gray-500'
              : 'bg-white dark:bg-tempo-gray-900 border-tempo-gray-200 dark:border-tempo-gray-700 text-tempo-gray-600 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white hover:border-tempo-gray-400 dark:hover:border-tempo-gray-500'
          }`}
          aria-label="Next slide"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Slide indicators */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-tempo-gray-900 dark:bg-white w-6'
                : 'bg-tempo-gray-300 dark:bg-tempo-gray-600 hover:bg-tempo-gray-400 dark:hover:bg-tempo-gray-500'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter and source */}
      <div className="text-center mt-2 text-sm text-tempo-gray-500 dark:text-tempo-gray-400">
        {currentSlide + 1} / {slides.length}
      </div>
      {!isTitleSlide && (
        <div className="text-center mt-4 text-xs text-tempo-gray-400 dark:text-tempo-gray-500">
          ¹ Tempo, "Stablecoins for Global Payouts" (Jan 14, 2026), <a href="https://tempo.xyz/blog/global-payouts" target="_blank" rel="noopener noreferrer" className="underline hover:text-tempo-gray-600 dark:hover:text-tempo-gray-300">tempo.xyz/blog/global-payouts</a>
        </div>
      )}
    </div>
  )
}
