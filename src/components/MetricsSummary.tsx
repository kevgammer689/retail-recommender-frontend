import { useEffect, useState } from 'react'
import { api, type MetricsResponse } from '../api/client'

function formatMetric(value: number | null, digits = 1) {
  return value === null ? 'No data' : value.toFixed(digits)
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
          <p className="panel-kicker">Operations</p>
          <h3>Request metrics</h3>
        </div>
        <button className="text-button" type="button" onClick={refreshMetrics}>
          Refresh
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
      {loading && !metrics && <p className="loading">Loading metrics…</p>}
      {metrics && (
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-label">Total requests</span>
            <strong>{metrics.total_requests}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Average latency</span>
            <strong>{formatMetric(metrics.avg_latency_ms)} ms</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Average recommendations</span>
            <strong>{formatMetric(metrics.avg_recommendation_count)}</strong>
          </div>
          <div className="metric">
            <span className="metric-label">Last request</span>
            <strong>
              {metrics.last_request_at
                ? new Date(metrics.last_request_at).toLocaleString()
                : 'No data'}
            </strong>
          </div>
        </div>
      )}
    </section>
  )
}
