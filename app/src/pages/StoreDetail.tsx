import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { PlaceholderTile } from '../components/PlaceholderTile';
import { QuantityStepper } from '../components/QuantityStepper';
import { getStore, getStoreProducts } from '../data/mockData';
import { useCart } from '../state/CartContext';

export function StoreDetail() {
  const { storeId = '' } = useParams();
  const navigate = useNavigate();
  const store = getStore(storeId);
  const allProducts = useMemo(() => getStoreProducts(storeId), [storeId]);
  const [activeCategory, setActiveCategory] = useState(store?.categories[0] ?? '');
  const { quantityOf, addToCart, setQuantity, lines } = useCart();

  if (!store) return <Navigate to="/" replace />;

  const visibleProducts = allProducts.filter((p) => p.category === activeCategory);

  const storeProductIds = new Set(allProducts.map((p) => p.id));
  const storeItemCount = lines
    .filter((l) => storeProductIds.has(l.productId))
    .reduce((sum, l) => sum + l.quantity, 0);
  const storeSubtotal = lines
    .filter((l) => storeProductIds.has(l.productId))
    .reduce((sum, l) => {
      const p = allProducts.find((prod) => prod.id === l.productId);
      return sum + (p ? p.price * l.quantity : 0);
    }, 0);

  return (
    <div className="screen">
      <PlaceholderTile
        emoji={store.bannerEmoji}
        size="100%"
        radius={0}
        fontSize={40}
        background="#f0f0ee"
        style={{ height: 130, flex: 'none' }}
      />
      <div
        style={{
          padding: '14px 18px 8px',
          display: 'flex',
          gap: 12,
          alignItems: 'flex-start',
          marginTop: -28,
          flex: 'none',
        }}
      >
        <PlaceholderTile
          emoji={store.logoEmoji}
          size={58}
          radius={14}
          fontSize={26}
          background="#fff"
          style={{ border: '3px solid #fff', boxShadow: '0 2px 6px rgba(0,0,0,.08)' }}
        />
        <div style={{ paddingTop: 30 }}>
          <div style={{ font: `600 16px 'Inter', sans-serif` }}>{store.name}</div>
          <div style={{ font: `12px 'Inter', sans-serif`, color: '#8a8a85' }}>
            ★ {store.rating.toFixed(1)} &nbsp;·&nbsp; {store.etaLabel} &nbsp;·&nbsp; {store.distance}
          </div>
        </div>
      </div>

      <div
        style={{
          margin: '10px 18px 12px',
          borderRadius: 12,
          padding: '10px 14px',
          color: '#9a9a95',
          font: `13px 'Inter', sans-serif`,
          background: '#f7f7f5',
          flex: 'none',
        }}
      >
        🔍&nbsp;&nbsp;Search within store
      </div>

      <div style={{ display: 'flex', gap: 8, padding: '0 18px 14px', overflowX: 'auto', flex: 'none' }}>
        {store.categories.map((cat) => {
          const active = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              style={{
                borderRadius: 999,
                font: `500 13px 'Inter', sans-serif`,
                textAlign: 'center',
                whiteSpace: 'nowrap',
                padding: '7px 16px',
                background: active ? '#1e7a3d' : '#f7f7f5',
                color: active ? '#fff' : '#555',
                border: 'none',
                flex: 'none',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 18px 18px', flex: 'none' }}>
        {visibleProducts.map((product) => {
          const qty = quantityOf(product.id);
          return (
            <div
              key={product.id}
              style={{
                display: 'flex',
                gap: 12,
                alignItems: 'center',
                padding: 10,
                border: '1px solid #eee',
                borderRadius: 16,
                boxShadow: '0 1px 3px rgba(0,0,0,.04)',
              }}
            >
              <Link to={`/store/${store.id}/product/${product.id}`} style={{ flex: 'none' }}>
                <PlaceholderTile emoji={product.emoji} size={48} radius={10} fontSize={22} />
              </Link>
              <Link
                to={`/store/${store.id}/product/${product.id}`}
                style={{ flex: 1, textDecoration: 'none', color: 'inherit' }}
              >
                <div style={{ font: `500 13.5px 'Inter', sans-serif` }}>{product.name}</div>
                <div style={{ font: `12px 'Inter', sans-serif`, color: '#8a8a85' }}>
                  ${product.price.toFixed(2)} / {product.unitLabel.replace('per ', '')}
                </div>
              </Link>
              {qty > 0 ? (
                <QuantityStepper
                  quantity={qty}
                  onChange={(next) => setQuantity(product.id, next)}
                  variant="solid"
                />
              ) : (
                <button
                  type="button"
                  aria-label={`Add ${product.name}`}
                  onClick={() => addToCart(product.id)}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                    fontSize: 16,
                    background: '#1e7a3d',
                    color: '#fff',
                    border: 'none',
                  }}
                >
                  +
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ flex: 1 }} />

      {storeItemCount > 0 && (
        <div style={{ position: 'sticky', bottom: 0, padding: '14px 18px', background: '#fff', flex: 'none', borderTop: '1px solid #eee' }}>
          <button
            type="button"
            onClick={() => navigate('/cart')}
            style={{
              width: '100%',
              padding: '13px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#1e7a3d',
              color: '#fff',
              border: 'none',
              borderRadius: 14,
              font: `600 15px 'Inter', sans-serif`,
            }}
          >
            <span>
              View Cart · {storeItemCount} item{storeItemCount !== 1 ? 's' : ''}
            </span>
            <span>${storeSubtotal.toFixed(2)}</span>
          </button>
        </div>
      )}
    </div>
  );
}
