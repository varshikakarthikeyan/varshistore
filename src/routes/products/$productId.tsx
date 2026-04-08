import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { getProduct } from '@/data/stores'

export const Route = createFileRoute('/products/$productId')({
  loader: ({ params }) => {
    const product = getProduct(Number(params.productId))
    if (!product) throw notFound()
    throw redirect({
      to: '/stores/$storeId/products/$productId',
      params: { storeId: product.storeId, productId: params.productId },
    })
  },
  component: () => null,
})
