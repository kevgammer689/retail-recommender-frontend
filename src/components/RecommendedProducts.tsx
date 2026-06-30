import type { Recommendation } from '../api/client'
import type { SampleProduct } from '../data/sampleProducts'

type RecommendedProductsProps = {
  recommendations: Recommendation[]
  catalog: SampleProduct[]
  cartProductIds: number[]
  loading: boolean
  error: string
  onAdd: (productId: number) => void
}

export function RecommendedProducts({
  recommendations,
  catalog,
  cartProductIds,
  loading,
  error,
  onAdd,
}: RecommendedProductsProps) {
  if (loading) {
    return <p className="recommendation-message">Buscando las mejores coincidencias...</p>
  }
  if (error) {
    return <p className="recommendation-message error-message">{error}</p>
  }
  if (recommendations.length === 0) {
    return (
      <p className="recommendation-message">
        No se encontraron recomendaciones para este carrito.
      </p>
    )
  }

  const cartSet = new Set(cartProductIds)

  return (
    <div className="recommendation-grid">
      {recommendations.map((recommendation, index) => {
        const localProduct = catalog.find(
          (product) =>
            product.productId === recommendation.recommended_product_id,
        )
        const displayName = localProduct?.name ?? recommendation.product_name
        const canAdd =
          Boolean(localProduct) &&
          !cartSet.has(recommendation.recommended_product_id)

        return (
          <article
            className="recommendation-card"
            key={recommendation.recommended_product_id}
          >
            <span className="recommendation-rank">
              {String(index + 1).padStart(2, '0')}
            </span>
            {localProduct ? (
              <img src={localProduct.imagePath} alt={displayName} />
            ) : (
              <img
                className="image-placeholder"
                src="/product-images/placeholders/generic.svg"
                alt=""
              />
            )}
            <div className="recommendation-card-body">
              <p className="product-id">
                Producto #{recommendation.recommended_product_id}
              </p>
              <h3>{displayName}</h3>
              <dl>
                <div>
                  <dt>Score</dt>
                  <dd>{recommendation.score.toFixed(4)}</dd>
                </div>
                <div>
                  <dt>Coincidencias del carrito</dt>
                  <dd>{recommendation.matched_cart_products}</dd>
                </div>
                <div>
                  <dt>Coocurrencia</dt>
                  <dd>{recommendation.cooccurrence_count.toLocaleString()}</dd>
                </div>
              </dl>
              {canAdd && (
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => onAdd(recommendation.recommended_product_id)}
                >
                  Agregar al carrito
                </button>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
