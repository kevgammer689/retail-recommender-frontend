import { useState } from 'react'
import { MetricsPage } from './components/MetricsPage'
import { StorePage } from './components/StorePage'

type ActiveView = 'store' | 'metrics'

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('store')

  return (
    <div className="app-shell">
      <header className="masthead">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">BS</span>
          <div>
            <p className="eyebrow">Local grocery intelligence</p>
            <h1>Basket Signal</h1>
          </div>
        </div>
        <nav aria-label="Primary navigation">
          <button
            className={activeView === 'store' ? 'active' : ''}
            type="button"
            onClick={() => setActiveView('store')}
          >
            Store
          </button>
          <button
            className={activeView === 'metrics' ? 'active' : ''}
            type="button"
            onClick={() => setActiveView('metrics')}
          >
            Metrics
          </button>
          <span className="nav-context">{activeView === 'store' ? 'Live catalog' : 'Operations'}</span>
        </nav>
      </header>

      {activeView === 'store' ? <StorePage /> : <MetricsPage />}

      <footer>
        <span>Retail Recommender MLOps</span>
        <span>Local inference · FastAPI · PostgreSQL</span>
      </footer>
    </div>
  )
}

export default App
