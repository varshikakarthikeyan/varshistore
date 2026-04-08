import { Link, createFileRoute } from '@tanstack/react-router'
import stores from '@/data/stores'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const colorMap: Record<string, string> = {
  indigo: 'bg-indigo-50 border-indigo-200 hover:border-indigo-400',
  rose: 'bg-rose-50 border-rose-200 hover:border-rose-400',
  amber: 'bg-amber-50 border-amber-200 hover:border-amber-400',
}

const iconBgMap: Record<string, string> = {
  indigo: 'bg-indigo-100 text-indigo-700',
  rose: 'bg-rose-100 text-rose-700',
  amber: 'bg-amber-100 text-amber-700',
}

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-5 py-20 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Welcome to Varshi Store
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Your destination for premium electronics, fashion, and home goods — all in one place.
          </p>
        </div>
      </section>

      {/* Store Grid */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Store</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stores.map((store) => (
            <Link
              key={store.id}
              to="/stores/$storeId"
              params={{ storeId: store.id }}
              className="no-underline"
            >
              <div
                className={`rounded-2xl border-2 p-8 transition-all duration-200 cursor-pointer ${colorMap[store.color] ?? 'bg-gray-50 border-gray-200 hover:border-gray-400'}`}
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5 ${iconBgMap[store.color] ?? 'bg-gray-100'}`}
                >
                  {store.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {store.name}
                </h3>
                <p className="text-sm font-medium text-gray-500 mb-3">
                  {store.tagline}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {store.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {store.products.length} products
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    Shop now →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-5 py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.flatMap((store) =>
              store.products.slice(0, 1).map((product) => (
                <Link
                  key={product.id}
                  to="/stores/$storeId/products/$productId"
                  params={{
                    storeId: store.id,
                    productId: product.id.toString(),
                  }}
                  className="no-underline"
                >
                  <div className="rounded-2xl border bg-white overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium text-gray-400 mb-1">{store.name}</p>
                      <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {product.shortDescription}
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        ${product.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-5 py-10 text-center text-sm">
          <p className="font-semibold text-white mb-1">Varshi Store</p>
          <p>Premium products, expertly curated.</p>
        </div>
      </footer>
    </div>
  )
}
