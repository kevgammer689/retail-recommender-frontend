import { useMemo, useState } from 'react'
import { sampleProducts } from '../data/sampleProducts'
import { ProductGrid } from './ProductGrid'

const ALL_CATEGORIES = 'All'

type StorePageProps = {
  cartProductIds: number[]
  onAdd: (productId: number) => void
  onOpenCart: () => void
}

export function StorePage({
  cartProductIds,
  onAdd,
  onOpenCart,
}: StorePageProps) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES)
  const categories = useMemo(
    () => [
      ALL_CATEGORIES,
      ...Array.from(new Set(sampleProducts.map((product) => product.category))),
    ],
    [],
  )
  const visibleProducts =
    activeCategory === ALL_CATEGORIES
      ? sampleProducts
      : sampleProducts.filter((product) => product.category === activeCategory)

  return (
    <main>
      <section className="products-intro">
        <div>
          <p className="eyebrow">Demo catalog</p>
          <h1>Choose products for your basket.</h1>
          <p>
            Add a few grocery items, then open your cart to see what the local
            recommendation model suggests next.
          </p>
        </div>
        <span className="catalog-count">{sampleProducts.length} products</span>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Products</p>
            <h2>Browse the catalog</h2>
          </div>
          <div className="category-filters" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? 'active' : ''}
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <ProductGrid
          products={visibleProducts}
          cartProductIds={cartProductIds}
          onAdd={onAdd}
        />
      </section>

      {cartProductIds.length > 0 && (
        <div className="cart-cta">
          <span>
            <strong>{cartProductIds.length}</strong>
            {cartProductIds.length === 1 ? ' product in cart' : ' products in cart'}
          </span>
          <button type="button" onClick={onOpenCart}>Ir al carrito</button>
        </div>
      )}
    </main>
  )
}
