import { useEffect, useState } from 'react'
import { api, type ModelInfoResponse } from '../api/client'

const formatNumber = new Intl.NumberFormat('en-US')

export function ModelInfo() {
  const [model, setModel] = useState<ModelInfoResponse | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.modelInfo().then(setModel).catch((reason: Error) => setError(reason.message))
  }, [])

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Artifact profile</p>
          <h3>Model information</h3>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
      {!error && !model && <p className="loading">Loading model metadata…</p>}
      {model && (
        <div className="metric-grid">
          <div className="metric model-type-metric">
            <span className="metric-label">Model type</span>
            <strong>{model.model_type.replaceAll('_', ' ')}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Serving mode</span>
            <strong>{model.serving_mode}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Artifact rows</span>
            <strong>{formatNumber.format(model.total_rows)}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Source products</span>
            <strong>{formatNumber.format(model.total_source_products)}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Recommended products</span>
            <strong>{formatNumber.format(model.total_recommended_products)}</strong>
          </div>
        </div>
      )}
    </section>
  )
}
