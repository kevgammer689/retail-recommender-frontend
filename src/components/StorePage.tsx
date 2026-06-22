import { useEffect, useMemo, useState } from 'react'
import { api, type Recommendation } from '../api/client'
import { sampleProducts } from '../data/sampleProducts'
import { CartPanel } from './CartPanel'
import { ProductGrid } from './ProductGrid'
import { RecommendedProducts } from './RecommendedProducts'

const DEFAULT_CART = [24852, 21137, 47766]
const ALL_CATEGORIES = 'All'

export function StorePage() {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES)
  const [cartProductIds, setCartProductIds] = useState<number[]>(DEFAULT_CART)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const categories = useMemo(
    () => [ALL_CATEGORIES, ...Array.from(new Set(sampleProducts.map((product) => product.category)))],
    [],
  )
  const visibleProducts = activeCategory === ALL_CATEGORIES
    ? sampleProducts
    : sampleProducts.filter((product) => product.category === activeCategory)
  const cartProducts = cartProductIds
    .map((productId) => sampleProducts.find((product) => product.productId === productId))
    .filter((product) => product !== undefined)

  useEffect(() => {
    let isCurrent = true

    if (cartProductIds.length === 0) {
      return () => { isCurrent = false }
    }

    api
      .recommend(cartProductIds, 5)
      .then((response) => {
        if (!isCurrent) return
        const cartSet = new Set(cartProductIds)
        setRecommendations(
          response.recommendations
            .filter((item) => !cartSet.has(item.recommended_product_id))
            .slice(0, 5),
        )
      })
      .catch((reason: Error) => {
        if (!isCurrent) return
        setRecommendations([])
        setError(reason.message)
      })
      .finally(() => {
        if (isCurrent) setLoading(false)
      })

    return () => { isCurrent = false }
  }, [cartProductIds])

  const addProduct = (productId: number) => {
    if (cartProductIds.includes(productId)) return
    setLoading(true)
    setError('')
    setCartProductIds([...cartProductIds, productId])
  }
  const removeProduct = (productId: number) => {
    const next = cartProductIds.filter((item) => item !== productId)
    setRecommendations([])
    setError('')
    setLoading(next.length > 0)
    setCartProductIds(next)
  }
  const clearCart = () => {
    setCartProductIds([])
    setRecommendations([])
    setError('')
    setLoading(false)
  }

  return (
    <main>
      <section className="store-hero">
        <div>
          <p className="eyebrow">Model-powered grocery demo</p>
          <h1>Build a basket. Discover what belongs next.</h1>
          <p>
            Browse the local catalog and let the item-to-item recommender turn
            your basket into useful product suggestions.
          </p>
        </div>
        <div className="hero-stat"><strong>13</strong><span>demo products</span></div>
      </section>

      <div className="store-layout">
        <section className="catalog-section">
          <div className="section-heading">
            <div><p className="eyebrow">Fresh picks</p><h2>Shop the catalog</h2></div>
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
            onAdd={addProduct}
            onRemove={removeProduct}
          />
        </section>
        <CartPanel products={cartProducts} onRemove={removeProduct} onClear={clearCart} />
      </div>

      <section className="recommendations-section">
        <div className="section-heading">
          <div><p className="eyebrow">Basket signal</p><h2>Recommended for this basket</h2></div>
          <p className="section-note">Up to 5 model-ranked products</p>
        </div>
        <RecommendedProducts
          recommendations={recommendations}
          catalog={sampleProducts}
          cartProductIds={cartProductIds}
          loading={loading}
          error={error}
          onAdd={addProduct}
        />
      </section>
    </main>
  )
}
