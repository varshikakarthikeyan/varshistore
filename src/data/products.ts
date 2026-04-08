// Re-export from stores for backward compatibility
import { getAllProducts } from './stores'
export type { Product } from './stores'
export default getAllProducts()
