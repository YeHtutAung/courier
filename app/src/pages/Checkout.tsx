import { useState, type CSSProperties } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { PlaceholderTile } from '../components/PlaceholderTile';
import { getProduct } from '../data/mockData';
import { useCart } from '../state/CartContext';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Card •••• 4821' },
  { id: 'wallet', label: 'Wallet' },
  { id: 'cod', label: 'Cash on Delivery' },
];

export function Checkout() {
  const navigate = useNavigate();
  const { lines, total, placeOrder } = useCart();
  const [timeSlot, setTimeSlot] = useState<'asap' | 'scheduled'>('asap');
  const [payment, setPayment] = useState('card');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [instructions, setInstructions] = useState('');

  if (lines.length === 0) return <Navigate to="/cart" replace />;

  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);

  const sectionLabel: CSSProperties = {
    font: `600 12px 'Inter', sans-serif`,
    marginBottom: 6,
    color: '#444',
  };

  return (
    <div className="screen">
      <div style={{ padding: '18px 18px 8px', font: `600 19px 'Inter', sans-serif`, flex: 'none' }}>
        Checkout
      </div>
      <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 14, flex: 'none' }}>
        <div>
          <div style={sectionLabel}>Delivery Address</div>
          <div style={{ border: '1px solid #eee', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)' }}>
            <PlaceholderTile emoji="📍" size="100%" radius={0} fontSize={26} background="#f0f0ee" style={{ height: 64 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px' }}>
              <div style={{ font: `13px 'Inter', sans-serif` }}>124 Maple St.</div>
              <button type="button" style={{ color: '#1e7a3d', font: `500 12px 'Inter', sans-serif`, background: 'none', border: 'none' }}>
                Edit
              </button>
            </div>
          </div>
        </div>

        <div>
          <div style={sectionLabel}>Delivery Time</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['asap', 'scheduled'] as const).map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTimeSlot(slot)}
                style={{
                  flex: 1,
                  padding: 9,
                  borderRadius: 999,
                  border: 'none',
                  font: `500 13px 'Inter', sans-serif`,
                  background: timeSlot === slot ? '#1e7a3d' : '#f7f7f5',
                  color: timeSlot === slot ? '#fff' : '#555',
                }}
              >
                {slot === 'asap' ? 'ASAP' : 'Scheduled'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={sectionLabel}>Payment Method</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {PAYMENT_METHODS.map((method) => {
              const selected = payment === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPayment(method.id)}
                  style={{
                    border: '1px solid #eee',
                    borderRadius: 16,
                    padding: '9px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    font: `13px 'Inter', sans-serif`,
                    background: '#fff',
                    color: selected ? '#1a1a1a' : '#9a9a95',
                  }}
                >
                  <span>{method.label}</span>
                  <span style={{ color: selected ? '#1e7a3d' : '#9a9a95' }}>{selected ? '●' : '○'}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSummaryOpen((v) => !v)}
          style={{
            border: '1px solid #eee',
            borderRadius: 16,
            padding: '11px 14px',
            display: 'flex',
            justifyContent: 'space-between',
            font: `13px 'Inter', sans-serif`,
            background: '#fff',
          }}
        >
          <span>Order summary ({itemCount} items)</span>
          <span style={{ color: '#9a9a95' }}>{summaryOpen ? '▲' : '▼'}</span>
        </button>
        {summaryOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: -8 }}>
            {lines.map((line) => {
              const product = getProduct(line.productId);
              if (!product) return null;
              return (
                <div
                  key={product.id}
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
          </div>
        )}

        <div>
          <div style={sectionLabel}>Special Instructions</div>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="e.g. leave at door"
            rows={2}
            style={{
              width: '100%',
              resize: 'none',
              borderRadius: 12,
              border: 'none',
              padding: '12px 14px',
              background: '#f7f7f5',
              color: '#1a1a1a',
              font: `13px 'Inter', sans-serif`,
            }}
          />
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ padding: '16px 18px', flex: 'none', borderTop: '1px solid #eee' }}>
        <button
          type="button"
          onClick={() => {
            placeOrder();
            navigate('/tracking');
          }}
          style={{
            width: '100%',
            padding: '14px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            background: '#1e7a3d',
            color: '#fff',
            border: 'none',
            borderRadius: 14,
            font: `600 15px 'Inter', sans-serif`,
          }}
        >
          <span>Place Order</span>
          <span>${total.toFixed(2)}</span>
        </button>
      </div>
    </div>
  );
}
