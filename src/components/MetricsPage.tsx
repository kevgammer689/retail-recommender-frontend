import { BackendStatus } from './BackendStatus'
import { MetricsSummary } from './MetricsSummary'
import { ModelInfo } from './ModelInfo'

export function MetricsPage() {
  return (
    <main>
      <section className="metrics-intro">
        <p className="eyebrow">Operación del sistema</p>
        <h1>Señales del modelo y del servicio.</h1>
        <p>
          Revisa la disponibilidad del backend, la cobertura del artifact y las
          métricas de requests del stack local de recomendación.
        </p>
      </section>
      <div className="metrics-layout">
        <BackendStatus />
        <ModelInfo />
        <MetricsSummary />
      </div>
    </main>
  )
}
