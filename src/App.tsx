import { BackendStatus } from './components/BackendStatus'
import { MetricsSummary } from './components/MetricsSummary'
import { ModelInfo } from './components/ModelInfo'
import { RecommendationPanel } from './components/RecommendationPanel'

function App() {
  return (
    <div className="app-shell">
      <header className="masthead">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            BS
          </span>
          <div>
            <p className="eyebrow">Local recommendation system</p>
            <h1>Basket Signal</h1>
          </div>
        </div>
        <p className="masthead-note">
          A compact operations console for item-to-item product discovery.
        </p>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="section-index">01 / Live service</p>
            <h2>Turn a shopping basket into the next useful suggestion.</h2>
            <p>
              Explore the local Instacart recommender, inspect its artifact, and
              watch operational signals without leaving this page.
            </p>
          </div>
          <BackendStatus />
        </section>

        <div className="dashboard-grid">
          <ModelInfo />
          <MetricsSummary />
        </div>

        <RecommendationPanel />
      </main>

      <footer>
        <span>Retail Recommender MLOps</span>
        <span>Local inference · FastAPI · PostgreSQL</span>
      </footer>
    </div>
  )
}

export default App
