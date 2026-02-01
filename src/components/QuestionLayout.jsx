import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function QuestionLayout({
  questionNumber,
  title,
  content,
  prevQuestion,
  nextQuestion
}) {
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
            Question {questionNumber}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tempo-gray-200 dark:bg-tempo-gray-800 text-tempo-gray-900 dark:text-white text-sm font-medium mb-4">
          <span className="w-5 h-5 rounded-full bg-tempo-black dark:bg-white text-white dark:text-tempo-black flex items-center justify-center text-xs font-bold">
            {questionNumber}
          </span>
          Question {questionNumber}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-tempo-gray-900 dark:text-white text-balance">
          {title || `Question ${questionNumber}`}
        </h1>
      </header>

      {/* Content */}
      <article className="card mb-12">
        {content ? (
          <div className="markdown-content">
            <ReactMarkdown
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
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-tempo-gray-100 dark:bg-tempo-gray-800 mb-4">
              <svg className="w-8 h-8 text-tempo-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-tempo-gray-900 dark:text-white mb-2">
              Content Coming Soon
            </h3>
            <p className="text-tempo-gray-500 dark:text-tempo-gray-400 max-w-sm mx-auto">
              The response for this question will be added here. Check back later for the complete answer.
            </p>
          </div>
        )}
      </article>

      {/* Navigation */}
      <nav className="flex items-center justify-between pt-6 border-t border-tempo-gray-200 dark:border-tempo-gray-800">
        {prevQuestion ? (
          <Link
            to={prevQuestion.href}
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
            <span className="text-sm font-medium">{prevQuestion.title}</span>
          </Link>
        ) : (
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
        )}

        {nextQuestion ? (
          <Link
            to={nextQuestion.href}
            className="flex items-center gap-2 text-tempo-gray-600 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white transition-colors group"
          >
            <span className="text-sm font-medium">{nextQuestion.title}</span>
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
        ) : (
          <Link
            to="/"
            className="flex items-center gap-2 text-tempo-gray-600 dark:text-tempo-gray-400 hover:text-tempo-gray-900 dark:hover:text-white transition-colors group"
          >
            <span className="text-sm font-medium">Back to Home</span>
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
        )}
      </nav>
    </div>
  )
}
