import { useMemo, useState } from 'react'
import { sampleProducts } from '../data/sampleProducts'
import { ProductGrid } from './ProductGrid'

const ALL_CATEGORIES = 'Todas'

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
          <p className="eyebrow">Catálogo demo</p>
          <h1>Elige productos para tu carrito.</h1>
          <p>
            Agrega algunos productos de supermercado y luego abre el carrito
            para ver qué recomienda el modelo local.
          </p>
        </div>
        <span className="catalog-count">{sampleProducts.length} productos</span>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Productos</p>
            <h2>Explora el catálogo</h2>
          </div>
          <div className="category-filters" aria-label="Filtrar por categoría">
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
            {cartProductIds.length === 1 ? ' producto en el carrito' : ' productos en el carrito'}
          </span>
          <button type="button" onClick={onOpenCart}>Ir al carrito</button>
        </div>
      )}
    </main>
  )
}
