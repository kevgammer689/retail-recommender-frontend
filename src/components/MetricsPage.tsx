import { BackendStatus } from './BackendStatus'
import { MetricsSummary } from './MetricsSummary'
import { ModelInfo } from './ModelInfo'

export function MetricsPage() {
  return (
    <main>
      <section className="metrics-intro">
        <p className="eyebrow">System operations</p>
        <h1>Model and service signals.</h1>
        <p>
          Inspect backend availability, artifact coverage, and request metrics
          for the local recommendation stack.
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
