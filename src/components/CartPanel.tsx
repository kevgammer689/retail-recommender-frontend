import type { SampleProduct } from '../data/sampleProducts'

type CartPanelProps = {
  products: SampleProduct[]
  onRemove: (productId: number) => void
  onClear: () => void
}

export function CartPanel({ products, onRemove, onClear }: CartPanelProps) {
  return (
    <aside className="basket-panel">
      <div className="basket-heading">
        <div>
          <p className="eyebrow">Your basket</p>
          <h2>{products.length} {products.length === 1 ? 'item' : 'items'}</h2>
        </div>
        {products.length > 0 && (
          <button className="text-button" type="button" onClick={onClear}>Clear</button>
        )}
      </div>

      {products.length === 0 ? (
        <p className="empty-state">Your basket is ready for something fresh.</p>
      ) : (
        <ul className="basket-list">
          {products.map((product) => (
            <li key={product.productId}>
              <img src={product.imagePath} alt="" />
              <div>
                <strong>{product.name}</strong>
                <span>#{product.productId}</span>
              </div>
              <button
                type="button"
                aria-label={`Remove ${product.name} from basket`}
                onClick={() => onRemove(product.productId)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
