import { useEffect, useState } from 'react'
import { api, type Recommendation } from '../api/client'
import { sampleProducts } from '../data/sampleProducts'
import { RecommendedProducts } from './RecommendedProducts'

type CartPanelProps = {
  cartProductIds: number[]
  onAdd: (productId: number) => void
  onRemove: (productId: number) => void
  onClear: () => void
  onBack: () => void
}

export function CartPanel({
  cartProductIds,
  onAdd,
  onRemove,
  onClear,
  onBack,
}: CartPanelProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(cartProductIds.length > 0)
  const [error, setError] = useState('')
  const cartProducts = cartProductIds
    .map((productId) =>
      sampleProducts.find((product) => product.productId === productId),
    )
    .filter((product) => product !== undefined)

  useEffect(() => {
    let isCurrent = true

    if (cartProductIds.length === 0) {
      return () => {
        isCurrent = false
      }
    }

    api
      .recommend(cartProductIds, 3)
      .then((response) => {
        if (!isCurrent) return
        const cartSet = new Set(cartProductIds)
        setRecommendations(
          response.recommendations
            .filter((item) => !cartSet.has(item.recommended_product_id))
            .slice(0, 3),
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

    return () => {
      isCurrent = false
    }
  }, [cartProductIds])

  const removeProduct = (productId: number) => {
    setRecommendations([])
    setError('')
    setLoading(cartProductIds.length > 1)
    onRemove(productId)
  }

  const clearCart = () => {
    setRecommendations([])
    setError('')
    setLoading(false)
    onClear()
  }

  const addRecommendedProduct = (productId: number) => {
    setLoading(true)
    setError('')
    onAdd(productId)
  }

  return (
    <main>
      <div className="cart-page-heading">
        <button className="back-button" type="button" onClick={onBack}>
          ← Volver a productos
        </button>
        <div>
          <p className="eyebrow">Tu carrito</p>
          <h1>{cartProducts.length} {cartProducts.length === 1 ? 'producto' : 'productos'}</h1>
        </div>
        {cartProducts.length > 0 && (
          <button className="text-button" type="button" onClick={clearCart}>
            Vaciar carrito
          </button>
        )}
      </div>

      <section className="cart-products-section">
        {cartProducts.length === 0 ? (
          <div className="empty-cart">
            <h2>Tu carrito está vacío.</h2>
            <p>Agrega productos para empezar a construir tu carrito.</p>
            <button className="primary-button" type="button" onClick={onBack}>
              Ver productos
            </button>
          </div>
        ) : (
          <ul className="cart-product-list">
            {cartProducts.map((product) => (
              <li key={product.productId}>
                <img src={product.imagePath} alt={product.name} />
                <div>
                  <span>{product.category}</span>
                  <h2>{product.name}</h2>
                  <p>Producto #{product.productId}</p>
                </div>
                <button type="button" onClick={() => removeProduct(product.productId)}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="recommendations-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Señal del carrito</p>
            <h2>Recomendaciones para tu carrito</h2>
          </div>
          <p className="section-note">Hasta 3 productos rankeados por el modelo</p>
        </div>
        {cartProductIds.length === 0 ? (
          <p className="recommendation-message">
            Agrega productos al carrito para recibir recomendaciones.
          </p>
        ) : (
          <RecommendedProducts
            recommendations={recommendations}
            catalog={sampleProducts}
            cartProductIds={cartProductIds}
            loading={loading}
            error={error}
            onAdd={addRecommendedProduct}
          />
        )}
      </section>
    </main>
  )
}
