import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { getStore, getProduct } from '@/data/stores'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/stores/$storeId/products/$productId')({
  component: ProductDetail,
  loader: ({ params }) => {
    const store = getStore(params.storeId)
    if (!store) throw notFound()
    const product = getProduct(Number(params.productId))
    if (!product || product.storeId !== params.storeId) throw notFound()
    return { store, product }
  },
})

function ProductDetail() {
  const { store, product } = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-900">
            Varshi Store
          </Link>
          <span>/</span>
          <Link
            to="/stores/$storeId"
            params={{ storeId: store.id }}
            className="hover:text-gray-900"
          >
            {store.name}
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Image */}
          <div className="w-full md:w-[55%]">
            <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[4/3]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="w-full md:w-[45%]">
            <p className="text-sm font-medium text-gray-400 mb-2">{store.name}</p>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            <div className="border rounded-2xl bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-gray-900">
                  ${product.price.toLocaleString()}
                </span>
              </div>
              <BuyButton productId={product.id} className="w-full justify-center" />
            </div>

            <Link
              to="/stores/$storeId"
              params={{ storeId: store.id }}
              className="inline-block mt-6 text-sm text-gray-500 hover:text-gray-900"
            >
              ← Back to {store.name}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
