import Header from './Header'
import Footer from './Footer'

export default function Layout({ children, onLogout }) {
  return (
    <div className="min-h-screen flex flex-col gradient-bg">
      <div className="gradient-overlay fixed inset-0 pointer-events-none" />
      <Header onLogout={onLogout} />
      <main className="flex-1 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  )
}
