import { useState } from 'react'
import { Link } from 'react-router-dom'
import FlowDiagram from '../components/FlowDiagram'
import Slideshow from '../components/Slideshow'
import CallStructure from '../components/CallStructure'

const tabs = [
  { id: 'slides', label: 'Slides' },
  { id: 'flow', label: 'Flow Diagram' },
  { id: 'calls', label: 'Call Structure' },
]

export default function Question2() {
  const [activeTab, setActiveTab] = useState('slides')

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
            Question 2
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-tempo-gray-900 dark:text-white text-balance">
          Question 2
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
        {activeTab === 'slides' && <Slideshow />}
        {activeTab === 'flow' && <FlowDiagram />}
        {activeTab === 'calls' && <CallStructure />}
      </article>

      {/* Navigation */}
      <nav className="flex items-center justify-between pt-6 border-t border-tempo-gray-200 dark:border-tempo-gray-800">
        <Link
          to="/question-1"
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
          <span className="text-sm font-medium">Question 1</span>
        </Link>

        <Link
          to="/question-3"
          className="flex items-center gap-2 text-tempo-gray-600 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white transition-colors group"
        >
          <span className="text-sm font-medium">Question 3</span>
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
