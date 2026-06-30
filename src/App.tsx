import { useState } from 'react'
import { CartPanel } from './components/CartPanel'
import { MetricsPage } from './components/MetricsPage'
import { StorePage } from './components/StorePage'

type ActiveView = 'products' | 'cart' | 'metrics'

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('products')
  const [cartProductIds, setCartProductIds] = useState<number[]>([])

  const addProduct = (productId: number) => {
    setCartProductIds((current) =>
      current.includes(productId) ? current : [...current, productId],
    )
  }

  const removeProduct = (productId: number) => {
    setCartProductIds((current) =>
      current.filter((item) => item !== productId),
    )
  }

  return (
    <div className="app-shell">
      <header className="masthead">
        <button
          className="brand-lockup"
          type="button"
          onClick={() => setActiveView('products')}
          aria-label="Ir a productos"
        >
          <span className="brand-mark" aria-hidden="true">BS</span>
          <span>
            <small>Demo local de supermercado</small>
            <strong>Basket Signal</strong>
          </span>
        </button>

        <nav aria-label="Navegación principal">
          <button
            className="metrics-link"
            type="button"
            onClick={() => setActiveView('metrics')}
          >
            Métricas del sistema
          </button>
          <button
            className={`cart-button ${activeView === 'cart' ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveView('cart')}
            aria-label={`Abrir carrito con ${cartProductIds.length} productos`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L20 8H7" />
              <circle cx="10" cy="20" r="1.25" />
              <circle cx="17" cy="20" r="1.25" />
            </svg>
            <span>Carrito</span>
            <strong>{cartProductIds.length}</strong>
          </button>
        </nav>
      </header>

      {activeView === 'products' && (
        <StorePage
          cartProductIds={cartProductIds}
          onAdd={addProduct}
          onOpenCart={() => setActiveView('cart')}
        />
      )}
      {activeView === 'cart' && (
        <CartPanel
          cartProductIds={cartProductIds}
          onAdd={addProduct}
          onRemove={removeProduct}
          onClear={() => setCartProductIds([])}
          onBack={() => setActiveView('products')}
        />
      )}
      {activeView === 'metrics' && <MetricsPage />}

      <footer>
        <span>Retail Recommender MLOps</span>
        <span>Inferencia local · FastAPI · PostgreSQL</span>
      </footer>
    </div>
  )
}

export default App
