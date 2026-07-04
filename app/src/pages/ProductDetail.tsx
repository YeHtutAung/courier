import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { PlaceholderTile } from '../components/PlaceholderTile';
import { QuantityStepper } from '../components/QuantityStepper';
import { getProduct, getStore } from '../data/mockData';
import { useCart } from '../state/CartContext';

export function ProductDetail() {
  const { storeId = '', productId = '' } = useParams();
  const navigate = useNavigate();
  const store = getStore(storeId);
  const product = getProduct(productId);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!store || !product) return <Navigate to="/" replace />;

  return (
    <div className="screen">
      <div style={{ position: 'relative', flex: 'none' }}>
        <PlaceholderTile
          emoji={product.emoji}
          size="100%"
          radius={0}
          fontSize={72}
          background="#f0f0ee"
          style={{ height: 230 }}
        />
        <button
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'rgba(255,255,255,.9)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
          }}
        >
          ←
        </button>
      </div>

      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, flex: 'none' }}>
        <div style={{ font: `600 20px 'Inter', sans-serif` }}>{product.name}</div>
        <div style={{ font: `600 16px 'Inter', sans-serif`, color: '#1e7a3d' }}>
          ${product.price.toFixed(2)} · {product.unitLabel}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: '#f7f7f5',
            borderRadius: 24,
            padding: '8px 18px',
            width: 'fit-content',
            marginTop: 8,
          }}
        >
          <QuantityStepper
            quantity={qty}
            onChange={(n) => setQty(Math.max(1, n))}
            size="md"
            variant="bare"
          />
        </div>

        <hr style={{ margin: '14px 0' }} />
        <div style={{ font: `600 14px 'Inter', sans-serif` }}>Description</div>
        <div style={{ font: `13px 'Inter', sans-serif`, color: '#6b6b6b', lineHeight: 1.6 }}>
          {product.description}
        </div>
        <div style={{ font: `600 14px 'Inter', sans-serif`, marginTop: 8 }}>Nutrition</div>
        <div
          style={{
            padding: '14px 16px',
            borderRadius: 12,
            background: '#f7f7f5',
            font: `12.5px 'Inter', sans-serif`,
            color: '#6b6b6b',
          }}
        >
          {product.nutrition}
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ position: 'sticky', bottom: 0, padding: '14px 18px', background: '#fff', flex: 'none', borderTop: '1px solid #eee' }}>
        <button
          type="button"
          onClick={() => {
            addToCart(product.id, qty);
            navigate(`/store/${store.id}`);
          }}
          style={{
            width: '100%',
            padding: 14,
            textAlign: 'center',
            background: '#1e7a3d',
            color: '#fff',
            border: 'none',
            borderRadius: 14,
            font: `600 15px 'Inter', sans-serif`,
          }}
        >
          Add to Cart · ${(product.price * qty).toFixed(2)}
        </button>
      </div>
    </div>
  );
}
