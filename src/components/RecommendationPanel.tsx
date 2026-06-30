import { type FormEvent, useState } from 'react'
import { api, type RecommendResponse } from '../api/client'

const DEFAULT_CART = '24852, 21137, 47766'

function parseProductIds(value: string) {
  const rawIds = value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  if (rawIds.length === 0) {
    throw new Error('Ingresa al menos un ID de producto.')
  }

  const ids = rawIds.map(Number)
  if (ids.some((id) => !Number.isInteger(id) || id <= 0)) {
    throw new Error('Los IDs de producto deben ser enteros positivos separados por comas.')
  }

  return [...new Set(ids)]
}

export function RecommendationPanel() {
  const [cartInput, setCartInput] = useState(DEFAULT_CART)
  const [topK, setTopK] = useState(10)
  const [result, setResult] = useState<RecommendResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    try {
      const cartIds = parseProductIds(cartInput)
      if (!Number.isInteger(topK) || topK <= 0) {
        throw new Error('Top K debe ser un entero positivo.')
      }

      setLoading(true)
      const response = await api.recommend(cartIds, topK)
      const cartSet = new Set(cartIds)
      setResult({
        ...response,
        recommendations: response.recommendations.filter(
          (item) => !cartSet.has(item.recommended_product_id),
        ),
      })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Falló la recomendación.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="panel recommendation-panel">
      <div className="recommendation-header">
        <div>
          <p className="panel-kicker">Explorador de carrito</p>
          <h3>Encuentra el siguiente producto.</h3>
          <p>
            Ingresa IDs de productos del catálogo Instacart. El modelo combina
            señales item-item para todo el carrito.
          </p>
        </div>

        <form className="recommendation-form" onSubmit={handleSubmit}>
          <label>
            IDs de producto
            <input
              value={cartInput}
              onChange={(event) => setCartInput(event.target.value)}
              placeholder="24852, 21137, 47766"
            />
          </label>
          <label>
            Top K
            <input
              type="number"
              min="1"
              max="50"
              value={topK}
              onChange={(event) => setTopK(Number(event.target.value))}
            />
          </label>
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Calculando...' : 'Obtener recomendaciones'}
          </button>
        </form>
      </div>

      <div className="results" aria-live="polite">
        {error && <p className="error-message">{error}</p>}
        {!error && !result && (
          <p className="empty">Envía el carrito de ejemplo para revisar recomendaciones.</p>
        )}
        {result && (
          <>
            <div className="result-section">
              <p className="table-label">Productos del carrito</p>
              <div className="product-chips">
                {result.cart_products.map((product) => (
                  <span className="product-chip" key={product.product_id}>
                    <strong>{product.product_name}</strong> #{product.product_id}
                  </span>
                ))}
              </div>
            </div>

            <div className="result-section">
              <p className="table-label">
                Recomendaciones · {result.recommendations.length} resultados
              </p>
              {result.recommendations.length === 0 ? (
                <p className="empty">No se encontraron recomendaciones para este carrito.</p>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Ranking</th>
                        <th>Producto</th>
                        <th>Score</th>
                        <th>Coocurrencia</th>
                        <th>Productos del carrito coincidentes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.recommendations.map((item, index) => (
                        <tr key={item.recommended_product_id}>
                          <td className="rank">{String(index + 1).padStart(2, '0')}</td>
                          <td>
                            <strong>{item.product_name}</strong>
                            <div>#{item.recommended_product_id}</div>
                          </td>
                          <td>{item.score.toFixed(6)}</td>
                          <td>{item.cooccurrence_count.toLocaleString()}</td>
                          <td>{item.matched_cart_products}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
