import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { PlaceholderTile } from '../components/PlaceholderTile';
import { getProduct } from '../data/mockData';
import { useCart } from '../state/CartContext';

const STEPS = [
  { label: 'Confirmed', done: true },
  { label: 'Preparing', done: true },
  { label: 'Picked Up', done: true },
  { label: 'On the way', done: false },
  { label: 'Delivered', done: false },
];

export function OrderTracking() {
  const { lastOrder, clearCart } = useCart();
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (lastOrder) clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!lastOrder) return <Navigate to="/" replace />;

  const itemCount = lastOrder.lines.reduce((sum, l) => sum + l.quantity, 0);

  return (
    <div className="screen">
      <PlaceholderTile
        emoji="🗺️"
        size="100%"
        radius={0}
        fontSize={40}
        background="#eef0ee"
        style={{ height: 210, flex: 'none' }}
      />
      <div style={{ padding: '16px 18px 4px', flex: 'none' }}>
        <div style={{ font: `600 15px 'Inter', sans-serif`, color: '#1e7a3d' }}>Arriving in ~18 min</div>
      </div>
      <div style={{ padding: '10px 18px', display: 'flex', gap: 6, flex: 'none' }}>
        {STEPS.map((step) => (
          <div key={step.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: step.done ? '#1e7a3d' : '#e4e4e0',
              }}
            />
            <div
              style={{
                font: `500 9.5px 'Inter', sans-serif`,
                marginTop: 5,
                textAlign: 'center',
                color: step.done ? '#444' : '#9a9a95',
              }}
            >
              {step.label}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          margin: '12px 18px',
          padding: 12,
          display: 'flex',
          gap: 12,
          alignItems: 'center',
          flex: 'none',
          border: '1px solid #eee',
          borderRadius: 16,
          boxShadow: '0 1px 3px rgba(0,0,0,.04)',
        }}
      >
        <PlaceholderTile emoji="🧑" size={44} radius={999} fontSize={20} />
        <div style={{ flex: 1 }}>
          <div style={{ font: `600 13.5px 'Inter', sans-serif` }}>Miguel R.</div>
          <div style={{ font: `12px 'Inter', sans-serif`, color: '#8a8a85' }}>★ 4.9 rider</div>
        </div>
        <a
          href="tel:+10000000000"
          aria-label="Call rider"
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
            background: '#1e7a3d',
            color: '#fff',
            textDecoration: 'none',
          }}
        >
          📞
        </a>
      </div>

      <button
        type="button"
        onClick={() => setDetailsOpen((v) => !v)}
        style={{
          margin: '0 18px',
          padding: '10px 14px',
          display: 'flex',
          justifyContent: 'space-between',
          font: `13px 'Inter', sans-serif`,
          flex: 'none',
          border: '1px solid #eee',
          borderRadius: 12,
          background: '#fff',
        }}
      >
        <span>Order details ({itemCount} items)</span>
        <span style={{ color: '#9a9a95' }}>{detailsOpen ? '▲' : '▼'}</span>
      </button>

      {detailsOpen && (
        <div style={{ margin: '8px 18px 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {lastOrder.lines.map((line) => {
            const product = getProduct(line.productId);
            if (!product) return null;
            return (
              <div
                key={line.productId}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  font: `12.5px 'Inter', sans-serif`,
                  color: '#6b6b6b',
                  padding: '0 4px',
                }}
              >
                <span>
                  {line.quantity} × {product.name}
                </span>
                <span>${(product.price * line.quantity).toFixed(2)}</span>
              </div>
            );
          })}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              font: `600 13px 'Inter', sans-serif`,
              padding: '6px 4px 0',
              borderTop: '1px solid #eee',
              marginTop: 4,
            }}
          >
            <span>Total</span>
            <span>${lastOrder.total.toFixed(2)}</span>
          </div>
        </div>
      )}

      <div style={{ flex: 1 }} />
    </div>
  );
}
