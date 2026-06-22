import type { SampleProduct } from '../data/sampleProducts'

type ProductGridProps = {
  products: SampleProduct[]
  cartProductIds: number[]
  onAdd: (productId: number) => void
  onRemove: (productId: number) => void
}

export function ProductGrid({ products, cartProductIds, onAdd, onRemove }: ProductGridProps) {
  const cartSet = new Set(cartProductIds)

  return (
    <div className="product-grid">
      {products.map((product) => {
        const isInCart = cartSet.has(product.productId)
        return (
          <article className="product-card" key={product.productId}>
            <div className="product-image-wrap">
              <img src={product.imagePath} alt={product.name} />
              <span className="category-badge">{product.category}</span>
            </div>
            <div className="product-card-body">
              <p className="product-id">Product #{product.productId}</p>
              <h3>{product.name}</h3>
              <button
                className={isInCart ? 'secondary-button' : 'primary-button'}
                type="button"
                onClick={() => isInCart ? onRemove(product.productId) : onAdd(product.productId)}
              >
                {isInCart ? 'Remove from basket' : 'Add to basket'}
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )
}
