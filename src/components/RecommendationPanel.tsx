import { type FormEvent, useState } from 'react'
import { api, type RecommendResponse } from '../api/client'

const DEFAULT_CART = '24852, 21137, 47766'

function parseProductIds(value: string) {
  const rawIds = value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  if (rawIds.length === 0) {
    throw new Error('Enter at least one product ID.')
  }

  const ids = rawIds.map(Number)
  if (ids.some((id) => !Number.isInteger(id) || id <= 0)) {
    throw new Error('Product IDs must be positive integers separated by commas.')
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
        throw new Error('Top K must be a positive integer.')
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
      setError(reason instanceof Error ? reason.message : 'Recommendation failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="panel recommendation-panel">
      <div className="recommendation-header">
        <div>
          <p className="panel-kicker">Basket explorer</p>
          <h3>Find the next product.</h3>
          <p>
            Enter product IDs from the Instacart catalog. The model combines
            item-to-item signals across the full basket.
          </p>
        </div>

        <form className="recommendation-form" onSubmit={handleSubmit}>
          <label>
            Product IDs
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
            {loading ? 'Calculating…' : 'Get recommendations'}
          </button>
        </form>
      </div>

      <div className="results" aria-live="polite">
        {error && <p className="error-message">{error}</p>}
        {!error && !result && (
          <p className="empty">Submit the sample basket to inspect recommendations.</p>
        )}
        {result && (
          <>
            <div className="result-section">
              <p className="table-label">Cart products</p>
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
                Recommendations · {result.recommendations.length} results
              </p>
              {result.recommendations.length === 0 ? (
                <p className="empty">No recommendations were found for this basket.</p>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Product</th>
                        <th>Score</th>
                        <th>Cooccurrence</th>
                        <th>Matched cart items</th>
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
