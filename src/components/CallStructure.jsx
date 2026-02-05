export default function CallStructure() {
  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-tempo-gray-900 dark:text-white mb-2">
          Call with Airwallex VP of Payments
        </h2>
        <p className="text-tempo-gray-600 dark:text-tempo-gray-400">
          Objective: Validate fit and align on a concrete pilot path
        </p>
        <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 bg-tempo-gray-100 dark:bg-tempo-gray-800 rounded-full text-sm text-tempo-gray-600 dark:text-tempo-gray-400">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          30 minutes
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-6 mb-10">
        <TimelineItem
          time="0–5 min"
          title="Frame and Immediate Discovery"
          items={[
            "Brief intro: why this conversation is timely for Airwallex's cross-border priorities",
            "Ask 2 anchoring questions to establish pain points:",
          ]}
          subItems={[
            "Where do settlement delays or trapped capital show up most today?",
            "How do you currently manage prefunding and liquidity across regions?",
          ]}
        />
        <TimelineItem
          time="5–10 min"
          title="Slide-driven Positioning"
          items={[
            "Walk through slides, tying Tempo's model directly to what we just heard",
            "Use slides as visual proof points, not a standalone presentation—keep it light to start off",
          ]}
        />
        <TimelineItem
          time="10–18 min"
          title="Deep Discovery and Problem Definition"
          items={[
            "Deep dive on current cross-border payout and treasury model",
            "Identify where cost, speed, or capital efficiency break down",
            "What is your familiarity with stablecoins internally or via partners, and what has or has not worked?",
          ]}
        />
        <TimelineItem
          time="18–22 min"
          title="Tempo Fit Mapping and Differentiation"
          items={[
            "Map how Tempo fits beneath the existing Airwallex stack",
            "Could this model make sense for your stack, what would we have to do to get there?",
          ]}
        />
        <TimelineItem
          time="22–30 min"
          title="Pilot Scoping and Next Steps"
          items={[
            "Propose to test a narrow corridor or internal settlement use case",
            "Align on success criteria and follow-up owners for pilot",
          ]}
        />
      </div>

      {/* Key Questions */}
      <Section title="Key Questions to Ask">
        <ul className="space-y-2">
          <QuestionItem>What are your pain points in cross border payments?</QuestionItem>
          <QuestionItem>Where do settlement delays or trapped capital show up most today?</QuestionItem>
          <QuestionItem>How do you currently manage prefunding and liquidity across regions?</QuestionItem>
          <QuestionItem>What is your familiarity with stablecoins internally or via partners, and what has or has not worked?</QuestionItem>
          <QuestionItem>What structure would make an alternative settlement rail compelling enough to pilot?</QuestionItem>
        </ul>
      </Section>

      {/* Value Proposition */}
      <Section title="Tempo Value Proposition Positioning">
        <div className="space-y-4">
          <ValueProp
            title="Settlement layer, not a wallet or merchant product"
            description="Tempo replaces correspondent hops with deterministic, single-step settlement, improving speed and liquidity efficiency without changing Airwallex APIs"
          />
          <ValueProp
            title="Flexible, easy integration model"
            description="Supports direct participation or indirect access via partners like Bridge"
          />
          <ValueProp
            title="Built for PSP scale"
            description="Predictable finality, high throughput, and clean reconciliation for finance and audit teams"
          />
        </div>
      </Section>

      {/* Outcomes */}
      <div className="grid sm:grid-cols-2 gap-6 mt-8">
        <Section title="Desired Outcomes" compact>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2 text-tempo-gray-700 dark:text-tempo-gray-300">
              <span className="text-tempo-success mt-0.5">✓</span>
              Agreement that settlement and liquidity efficiency warrant deeper exploration
            </li>
            <li className="flex items-start gap-2 text-tempo-gray-700 dark:text-tempo-gray-300">
              <span className="text-tempo-success mt-0.5">✓</span>
              Alignment on one concrete use case (inter-entity funding or single payout corridor)
            </li>
          </ul>
        </Section>

        <Section title="Next Steps" compact>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2 text-tempo-gray-700 dark:text-tempo-gray-300">
              <span className="text-tempo-gray-400 mt-0.5">→</span>
              Share corridor-level strawman with volumes, current costs, and target improvements
            </li>
            <li className="flex items-start gap-2 text-tempo-gray-700 dark:text-tempo-gray-300">
              <span className="text-tempo-gray-400 mt-0.5">→</span>
              Introduce treasury and infrastructure stakeholders
            </li>
            <li className="flex items-start gap-2 text-tempo-gray-700 dark:text-tempo-gray-300">
              <span className="text-tempo-gray-400 mt-0.5">→</span>
              Define pilot scope, success metrics, and integration model
            </li>
          </ul>
        </Section>
      </div>
    </div>
  )
}

function TimelineItem({ time, title, items, subItems }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-20 text-right">
        <span className="text-sm font-mono font-medium text-tempo-gray-500 dark:text-tempo-gray-400">
          {time}
        </span>
      </div>
      <div className="flex-shrink-0 flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-tempo-gray-900 dark:bg-white" />
        <div className="w-0.5 flex-1 bg-tempo-gray-200 dark:bg-tempo-gray-700 mt-2" />
      </div>
      <div className="flex-1 pb-6">
        <h4 className="font-semibold text-tempo-gray-900 dark:text-white mb-2">
          {title}
        </h4>
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li key={i} className="text-sm text-tempo-gray-600 dark:text-tempo-gray-400 flex items-start gap-2">
              <span className="text-tempo-gray-400 mt-1">•</span>
              {item}
            </li>
          ))}
        </ul>
        {subItems && (
          <ul className="mt-2 ml-4 space-y-1">
            {subItems.map((item, i) => (
              <li key={i} className="text-sm text-tempo-gray-500 dark:text-tempo-gray-500 italic flex items-start gap-2">
                <span className="text-tempo-gray-300 mt-1">–</span>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function Section({ title, children, compact }) {
  return (
    <div className={compact ? '' : 'mt-8'}>
      <h3 className={`font-semibold text-tempo-gray-900 dark:text-white mb-4 ${compact ? 'text-sm' : ''}`}>
        {title}
      </h3>
      {children}
    </div>
  )
}

function QuestionItem({ children }) {
  return (
    <li className="flex items-start gap-3 text-tempo-gray-700 dark:text-tempo-gray-300">
      <span className="flex-shrink-0 w-5 h-5 rounded bg-tempo-gray-100 dark:bg-tempo-gray-800 flex items-center justify-center text-tempo-gray-500 text-xs">
        ?
      </span>
      {children}
    </li>
  )
}

function ValueProp({ title, description }) {
  return (
    <div className="p-4 bg-tempo-gray-100/50 dark:bg-tempo-gray-800/50 rounded-lg border border-tempo-gray-200 dark:border-tempo-gray-700">
      <h4 className="font-medium text-tempo-gray-900 dark:text-white mb-1">
        {title}
      </h4>
      <p className="text-sm text-tempo-gray-600 dark:text-tempo-gray-400">
        {description}
      </p>
    </div>
  )
}
