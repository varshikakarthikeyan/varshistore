import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { getStore } from '@/data/stores'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/stores/$storeId/')({
  component: StoreIndex,
  loader: ({ params }) => {
    const store = getStore(params.storeId)
    if (!store) throw notFound()
    return store
  },
})

function StoreIndex() {
  const store = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Store Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-5 py-12">
          <Link to="/" className="text-sm text-gray-500 hover:text-gray-900 mb-4 inline-block">
            ← All Stores
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{store.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{store.name}</h1>
              <p className="text-gray-500 mt-1">{store.tagline}</p>
            </div>
          </div>
          <p className="mt-4 text-gray-600 max-w-2xl">{store.description}</p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-5 py-12">
        <h2 className="text-xl font-bold text-gray-900 mb-8">
          {store.products.length} Products
        </h2>
        <div className="space-y-24">
          {store.products.map((product, index) => (
            <div
              key={product.id}
              className={`flex flex-col md:flex-row items-stretch gap-8 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-[55%]">
                <Link
                  to="/stores/$storeId/products/$productId"
                  params={{ storeId: store.id, productId: product.id.toString() }}
                  className="block"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>
              </div>

              <div className="w-full md:w-[45%] flex items-center">
                <div className="rounded-2xl border bg-white p-8 w-full">
                  <p className="text-xs font-medium text-gray-400 mb-2">{store.name}</p>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {product.shortDescription}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">
                      ${product.price.toLocaleString()}
                    </span>
                    <div className="flex gap-3">
                      <Link
                        to="/stores/$storeId/products/$productId"
                        params={{ storeId: store.id, productId: product.id.toString() }}
                        className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50 transition-colors no-underline text-gray-700"
                      >
                        Details
                      </Link>
                      <BuyButton productId={product.id} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
