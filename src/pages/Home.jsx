import { Link } from 'react-router-dom'

const questions = [
  {
    number: 1,
    title: 'Question 1',
    description: 'Click to view the first question response',
    href: '/question-1',
  },
  {
    number: 2,
    title: 'Question 2',
    description: 'Click to view the second question response',
    href: '/question-2',
  },
  {
    number: 3,
    title: 'Question 3',
    description: 'Click to view the third question response',
    href: '/question-3',
  },
]

export default function Home() {
  return (
    <div className="animate-slide-up">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tempo-gray-200 dark:bg-tempo-gray-800 text-tempo-gray-900 dark:text-white text-sm font-medium mb-6">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Take-Home Assignment
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-tempo-gray-900 dark:text-white mb-6 text-balance">
          Welcome to My Tempo Interview Assignment
        </h1>
        <p className="text-lg sm:text-xl text-tempo-gray-600 dark:text-tempo-gray-400 max-w-2xl mx-auto text-balance">
          This site contains my responses to the Tempo take-home assignment.
          Navigate using the cards below or the menu to view my answers.
        </p>
      </section>

      {/* Question Cards */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-tempo-gray-900 dark:text-white mb-8 text-center">
          Assignment Questions
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {questions.map((question) => (
            <Link
              key={question.number}
              to={question.href}
              className="card-hover group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-tempo-gray-100 dark:bg-tempo-gray-800 flex items-center justify-center text-tempo-gray-900 dark:text-white font-bold text-xl group-hover:bg-tempo-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-tempo-black transition-all duration-200">
                  {question.number}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-tempo-gray-900 dark:text-white mb-1 group-hover:text-tempo-gray-600 dark:group-hover:text-tempo-gray-300 transition-colors">
                    {question.title}
                  </h3>
                  <p className="text-sm text-tempo-gray-500 dark:text-tempo-gray-400">
                    {question.description}
                  </p>
                </div>
                <svg
                  className="w-5 h-5 text-tempo-gray-400 group-hover:text-tempo-gray-900 dark:group-hover:text-white group-hover:translate-x-1 transition-all duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="text-center">
        <div className="card inline-block max-w-xl">
          <div className="flex items-center justify-center gap-3 text-tempo-gray-600 dark:text-tempo-gray-400">
            <svg className="w-5 h-5 text-tempo-gray-500 dark:text-tempo-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
            <span className="text-sm">
              Please navigate using the cards above or the navigation menu to view my answers.
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
