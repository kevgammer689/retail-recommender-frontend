import { useEffect, useState } from 'react'
import { api, type MetricsResponse } from '../api/client'

function formatMetric(value: number | null, digits = 1) {
  return value === null ? 'Sin datos' : value.toFixed(digits)
}

export function MetricsSummary() {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const refreshMetrics = () => {
    setLoading(true)
    setError('')
    api
      .metrics()
      .then(setMetrics)
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    api
      .metrics()
      .then(setMetrics)
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Operaciones</p>
          <h3>Métricas de requests</h3>
        </div>
        <button className="text-button" type="button" onClick={refreshMetrics}>
          Actualizar
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
      {loading && !metrics && <p className="loading">Cargando métricas...</p>}
      {metrics && (
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-label">Requests totales</span>
            <strong>{metrics.total_requests}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Latencia promedio</span>
            <strong>{formatMetric(metrics.avg_latency_ms)} ms</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Promedio de recomendaciones</span>
            <strong>{formatMetric(metrics.avg_recommendation_count)}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Último request</span>
            <strong>
              {metrics.last_request_at
                ? new Date(metrics.last_request_at).toLocaleString('es-CO')
                : 'Sin datos'}
            </strong>
          </div>
        </div>
      )}
    </section>
  )
}
