import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlaceholderTile } from '../components/PlaceholderTile';
import { QuantityStepper } from '../components/QuantityStepper';
import { getProduct, getStore } from '../data/mockData';
import { useCart } from '../state/CartContext';

export function Cart() {
  const navigate = useNavigate();
  const { lines, setQuantity, removeFromCart, subtotal, deliveryFee, total } = useCart();
  const [promo, setPromo] = useState('');

  const groups = useMemo(() => {
    const byStore = new Map<string, typeof lines>();
    for (const line of lines) {
      const product = getProduct(line.productId);
      if (!product) continue;
      const arr = byStore.get(product.storeId) ?? [];
      arr.push(line);
      byStore.set(product.storeId, arr);
    }
    return Array.from(byStore.entries()).map(([storeId, storeLines]) => ({
      store: getStore(storeId),
      lines: storeLines,
    }));
  }, [lines]);

  return (
    <div className="screen">
      <div style={{ padding: '18px 18px 8px', font: `600 19px 'Inter', sans-serif`, flex: 'none' }}>
        Your Cart
      </div>

      {lines.length === 0 ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: 24,
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 32 }}>🛒</div>
          <div style={{ font: `600 15px 'Inter', sans-serif` }}>Your cart is empty</div>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              marginTop: 8,
              padding: '10px 18px',
              background: '#1e7a3d',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              font: `600 13px 'Inter', sans-serif`,
            }}
          >
            Browse stores
          </button>
        </div>
      ) : (
        <>
          <div style={{ padding: '0 18px', flex: 'none' }}>
            {groups.map(({ store, lines: storeLines }) =>
              store ? (
                <div key={store.id}>
                  <div
                    style={{
                      font: `500 12px 'Inter', sans-serif`,
                      color: '#8a8a85',
                      margin: '10px 0 8px',
                      textTransform: 'uppercase',
                      letterSpacing: '.04em',
                    }}
                  >
                    {store.name}
                  </div>
                  {storeLines.map((line) => {
                    const product = getProduct(line.productId);
                    if (!product) return null;
                    return (
                      <div key={product.id}>
                        <div
                          style={{
                            display: 'flex',
                            gap: 12,
                            alignItems: 'center',
                            padding: '10px 0',
                            borderTop: '1px solid #eee',
                          }}
                        >
                          <PlaceholderTile emoji={product.emoji} size={46} radius={10} fontSize={20} />
                          <div style={{ flex: 1 }}>
                            <div style={{ font: `500 13.5px 'Inter', sans-serif` }}>{product.name}</div>
                            <div style={{ font: `12px 'Inter', sans-serif`, color: '#8a8a85' }}>
                              ${product.price.toFixed(2)} / {product.unitLabel.replace('per ', '')}
                            </div>
                          </div>
                          <QuantityStepper
                            quantity={line.quantity}
                            onChange={(n) => setQuantity(product.id, n)}
                          />
                        </div>
                        <div style={{ textAlign: 'right', padding: '4px 0' }}>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            style={{
                              font: `500 12px 'Inter', sans-serif`,
                              color: '#b0433a',
                              background: 'none',
                              border: 'none',
                              padding: 0,
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null,
            )}
          </div>

          <hr style={{ margin: '8px 18px' }} />
          <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 6, flex: 'none' }}>
            <input
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="Enter promo code"
              style={{
                borderRadius: 12,
                padding: '10px 14px',
                border: 'none',
                color: '#1a1a1a',
                font: `13px 'Inter', sans-serif`,
                background: '#f7f7f5',
              }}
            />
          </div>

          <div style={{ flex: 1 }} />

          <div style={{ padding: '16px 18px', flex: 'none', borderTop: '1px solid #eee' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                font: `13px 'Inter', sans-serif`,
                color: '#6b6b6b',
                marginBottom: 4,
              }}
            >
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                font: `13px 'Inter', sans-serif`,
                color: '#6b6b6b',
                marginBottom: 4,
              }}
            >
              <span>Delivery fee</span>
              <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                font: `600 16px 'Inter', sans-serif`,
                margin: '8px 0 12px',
              }}
            >
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/checkout')}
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
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
