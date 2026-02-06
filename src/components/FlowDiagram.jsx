const participants = [
  { id: 'merchant', name: 'Merchant', short: 'M' },
  { id: 'airwallex', name: 'Airwallex', short: 'AW' },
  { id: 'bridge', name: 'Bridge', short: 'B' },
  { id: 'tempo', name: 'Tempo Network', short: 'T' },
  { id: 'localrail', name: 'Local Rail', short: 'LR' },
  { id: 'beneficiary', name: 'Beneficiary', short: 'BN' },
]

const steps = [
  {
    num: 1,
    title: 'Initiate Payout',
    type: 'instruction',
    from: 'merchant',
    to: 'airwallex',
    description: 'Payout request with amount, currency, destination, and beneficiary details',
  },
  {
    num: 2,
    title: 'Validate & Reserve',
    type: 'internal',
    at: 'airwallex',
    description: 'KYB/sanctions screening, debit merchant balance, lock FX and fees, create Payment ID',
  },
  {
    num: 3,
    title: 'Instruct Bridge',
    type: 'instruction',
    from: 'airwallex',
    to: 'bridge',
    description: 'Execute payout with Payment ID, corridor, amount, beneficiary details',
  },
  {
    num: 4,
    title: 'Draw Liquidity',
    type: 'instruction',
    from: 'airwallex',
    to: 'bridge',
    description: 'API call draws against pre-established credit line or prefunded Bridge balance',
  },
  {
    num: 5,
    title: 'Stablecoin Sourcing',
    type: 'internal',
    at: 'bridge',
    description: 'Bridge sources USDC/USDT from treasury reserves OR mints custom stablecoin via Bridge Open Issuance; funds move to Bridge source wallet on Tempo',
  },
  {
    num: 6,
    title: 'On-chain Settlement',
    type: 'value',
    from: 'bridge',
    to: 'tempo',
    description: 'Bridge signs transaction; Tempo validates and finalizes; stablecoins arrive at Bridge destination wallet on Tempo; transaction hash returned',
  },
  {
    num: 7,
    title: 'Reconciliation',
    type: 'internal',
    at: 'bridge',
    description: 'Link Tempo Tx Hash to Payment ID, apply limits, monitoring, audit logs',
  },
  {
    num: 8,
    title: 'Settlement Path Decision',
    type: 'internal',
    at: 'bridge',
    description: 'Determine if beneficiary needs fiat off-ramp or can receive stablecoins directly',
  },
  {
    num: '9a',
    title: 'Path A: Fiat Off-ramp',
    type: 'value',
    from: 'bridge',
    to: 'localrail',
    description: 'Bridge or local partner redeems stablecoins for local fiat via banking partner',
  },
  {
    num: '9b',
    title: 'Path B: Stablecoin Direct',
    type: 'value',
    from: 'bridge',
    to: 'beneficiary',
    description: 'Beneficiary receives stablecoins in wallet on Tempo; can spend via Bridge-issued Visa card or hold',
  },
  {
    num: '10a',
    title: 'Local Fiat Payout',
    type: 'value',
    from: 'localrail',
    to: 'beneficiary',
    description: 'Final fiat delivery via local bank or instant payment rail (Path A only)',
  },
  {
    num: '10b',
    title: 'Stablecoin Receipt',
    type: 'internal',
    at: 'beneficiary',
    description: 'Beneficiary confirms receipt in wallet (Path B only)',
  },
  {
    num: 11,
    title: 'Status & Reporting',
    type: 'instruction',
    from: 'bridge',
    to: 'merchant',
    via: 'airwallex',
    description: 'Completion status, Tempo transaction hash, timestamps, fees, and confirmation',
  },
]

function StepCard({ step }) {
  const isValue = step.type === 'value'
  const isInstruction = step.type === 'instruction'
  const isInternal = step.type === 'internal'

  return (
    <div className="relative">
      {/* Step number badge */}
      <div className="absolute -left-3 -top-3 w-7 h-7 rounded-full bg-tempo-gray-900 dark:bg-white text-white dark:text-tempo-gray-900 text-sm font-bold flex items-center justify-center z-10">
        {step.num}
      </div>

      <div
        className={`
          rounded-lg p-4 border-2 transition-all
          ${isValue ? 'border-tempo-gray-900 dark:border-white bg-tempo-gray-50 dark:bg-tempo-gray-800' : ''}
          ${isInstruction ? 'border-dashed border-tempo-gray-400 dark:border-tempo-gray-600 bg-white dark:bg-tempo-gray-900' : ''}
          ${isInternal ? 'border-tempo-gray-300 dark:border-tempo-gray-700 bg-tempo-gray-100 dark:bg-tempo-gray-800/50' : ''}
        `}
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <h4 className="font-semibold text-tempo-gray-900 dark:text-white text-sm">
            {step.title}
          </h4>
          <span
            className={`
              text-xs px-2 py-0.5 rounded-full font-medium
              ${isValue ? 'bg-tempo-gray-900 dark:bg-white text-white dark:text-tempo-gray-900' : ''}
              ${isInstruction ? 'bg-tempo-gray-200 dark:bg-tempo-gray-700 text-tempo-gray-700 dark:text-tempo-gray-300' : ''}
              ${isInternal ? 'bg-tempo-gray-300 dark:bg-tempo-gray-600 text-tempo-gray-700 dark:text-tempo-gray-300' : ''}
            `}
          >
            {isValue ? 'Value' : isInstruction ? 'Instruction' : 'Internal'}
          </span>
        </div>

        {/* Flow indicator */}
        <div className="flex items-center gap-1 text-xs text-tempo-gray-500 dark:text-tempo-gray-400 mb-2">
          {step.from && (
            <>
              <span className="font-mono bg-tempo-gray-200 dark:bg-tempo-gray-700 px-1.5 py-0.5 rounded">
                {participants.find((p) => p.id === step.from)?.short}
              </span>
              {step.via ? (
                <>
                  <span>→</span>
                  <span className="font-mono bg-tempo-gray-200 dark:bg-tempo-gray-700 px-1.5 py-0.5 rounded">
                    {participants.find((p) => p.id === step.via)?.short}
                  </span>
                </>
              ) : null}
              <span>→</span>
              <span className="font-mono bg-tempo-gray-200 dark:bg-tempo-gray-700 px-1.5 py-0.5 rounded">
                {participants.find((p) => p.id === step.to)?.short}
              </span>
            </>
          )}
          {step.at && (
            <span className="font-mono bg-tempo-gray-200 dark:bg-tempo-gray-700 px-1.5 py-0.5 rounded">
              @ {participants.find((p) => p.id === step.at)?.name}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-tempo-gray-600 dark:text-tempo-gray-400 leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  )
}

function VerticalFlow() {
  return (
    <div className="relative">
      {/* Participant header */}
      <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-tempo-gray-200 dark:border-tempo-gray-800">
        {participants.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-tempo-gray-100 dark:bg-tempo-gray-800"
          >
            <span className="font-mono text-xs font-bold text-tempo-gray-900 dark:text-white">
              {p.short}
            </span>
            <span className="text-xs text-tempo-gray-600 dark:text-tempo-gray-400">
              {p.name}
            </span>
          </div>
        ))}
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.num}>
            <StepCard step={step} />
            {index < steps.length - 1 && (
              <div className="flex justify-center py-2">
                <svg
                  className="w-5 h-5 text-tempo-gray-400 dark:text-tempo-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function FlowDiagram() {
  return (
    <div>
      {/* Header section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-tempo-gray-900 dark:text-white mb-2">
          Cross-border Payout Funds Flow
        </h2>
        <p className="text-tempo-gray-600 dark:text-tempo-gray-400 mb-4">
          Airwallex + Bridge + Tempo integration for international settlements
        </p>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-tempo-gray-900 dark:bg-white" />
            <span className="text-tempo-gray-600 dark:text-tempo-gray-400">Value movement</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 border-t-2 border-dashed border-tempo-gray-400" />
            <span className="text-tempo-gray-600 dark:text-tempo-gray-400">API / Instruction</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-tempo-gray-200 dark:bg-tempo-gray-700" />
            <span className="text-tempo-gray-600 dark:text-tempo-gray-400">Internal process</span>
          </div>
        </div>
      </div>

      {/* Main flow diagram */}
      <VerticalFlow />

    </div>
  )
}
