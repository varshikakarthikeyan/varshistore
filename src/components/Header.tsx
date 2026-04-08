import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Varshi Store
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-gray-900 transition-colors">
            All Stores
          </Link>
          <Link
            to="/stores/$storeId"
            params={{ storeId: 'electronics' }}
            className="hover:text-gray-900 transition-colors"
          >
            Electronics
          </Link>
          <Link
            to="/stores/$storeId"
            params={{ storeId: 'fashion' }}
            className="hover:text-gray-900 transition-colors"
          >
            Fashion
          </Link>
          <Link
            to="/stores/$storeId"
            params={{ storeId: 'home' }}
            className="hover:text-gray-900 transition-colors"
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  )
}
