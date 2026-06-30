import { useEffect, useState } from 'react'
import { api, type ModelInfoResponse } from '../api/client'

const formatNumber = new Intl.NumberFormat('es-CO')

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
          <p className="panel-kicker">Perfil del artifact</p>
          <h3>Información del modelo</h3>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
      {!error && !model && <p className="loading">Cargando metadata del modelo...</p>}
      {model && (
        <div className="metric-grid">
          <div className="metric model-type-metric">
            <span className="metric-label">Tipo de modelo</span>
            <strong>{model.model_type.replaceAll('_', ' ')}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Modo de serving</span>
            <strong>{model.serving_mode}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Filas del artifact</span>
            <strong>{formatNumber.format(model.total_rows)}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Productos origen</span>
            <strong>{formatNumber.format(model.total_source_products)}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Productos recomendados</span>
            <strong>{formatNumber.format(model.total_recommended_products)}</strong>
          </div>
        </div>
      )}
    </section>
  )
}
