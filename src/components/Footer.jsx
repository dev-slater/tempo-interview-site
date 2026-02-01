export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-tempo-gray-200 dark:border-tempo-gray-800 py-8 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-tempo-black dark:bg-white flex items-center justify-center">
              <span className="text-white dark:text-tempo-black font-bold text-sm">T</span>
            </div>
            <span className="text-sm text-tempo-gray-500 dark:text-tempo-gray-400">
              Tempo Interview Assignment
            </span>
          </div>
          <p className="text-sm text-tempo-gray-400 dark:text-tempo-gray-500">
            {currentYear} &middot; Built for Tempo take-home assessment
          </p>
        </div>
      </div>
    </footer>
  )
}
