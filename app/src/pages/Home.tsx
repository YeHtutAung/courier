import { Link, useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { PlaceholderTile } from '../components/PlaceholderTile';
import { homeCategories, stores } from '../data/mockData';

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="screen">
      <div
        style={{
          padding: '18px 18px 10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flex: 'none',
        }}
      >
        <div>
          <div
            style={{
              font: `500 11px 'Inter', sans-serif`,
              color: '#9a9a95',
              letterSpacing: '.04em',
              textTransform: 'uppercase',
            }}
          >
            Deliver to
          </div>
          <div
            style={{
              font: `600 16px 'Inter', sans-serif`,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginTop: 2,
            }}
          >
            124 Maple St.
            <button
              type="button"
              style={{
                color: '#1e7a3d',
                font: `500 13px 'Inter', sans-serif`,
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              Change
            </button>
          </div>
        </div>
        <button
          type="button"
          aria-label="Notifications"
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: '#f7f7f5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            font: '15px sans-serif',
            border: 'none',
            flex: 'none',
          }}
        >
          🔔
        </button>
      </div>

      <button
        type="button"
        onClick={() => navigate('/search')}
        style={{
          margin: '8px 18px 16px',
          borderRadius: 14,
          padding: '12px 14px',
          color: '#9a9a95',
          font: `14px 'Inter', sans-serif`,
          background: '#f7f7f5',
          flex: 'none',
          border: 'none',
          textAlign: 'left',
        }}
      >
        🔍&nbsp;&nbsp;Search stores or products
      </button>

      <div style={{ display: 'flex', gap: 16, padding: '0 18px 18px', overflowX: 'auto', flex: 'none' }}>
        {homeCategories.map((cat) => (
          <div
            key={cat.name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              flex: 'none',
              width: 58,
            }}
          >
            <PlaceholderTile emoji={cat.emoji} size={52} radius={16} fontSize={22} />
            <div
              style={{
                font: `500 10.5px 'Inter', sans-serif`,
                textAlign: 'center',
                color: '#444',
              }}
            >
              {cat.name}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          height: 120,
          margin: '0 18px 20px',
          borderRadius: 18,
          background: 'linear-gradient(135deg,#1e7a3d,#2fa758)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          color: '#fff',
          flex: 'none',
        }}
      >
        <div style={{ font: `600 15px 'Inter', sans-serif` }}>20% off your first order</div>
        <div style={{ display: 'flex', gap: 5 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(255,255,255,.5)' }} />
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(255,255,255,.5)' }} />
        </div>
      </div>

      <div style={{ padding: '0 18px 10px', font: `600 16px 'Inter', sans-serif`, flex: 'none' }}>
        Stores near you
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '0 18px 20px', flex: 'none' }}>
        {stores.map((store) => (
          <Link
            key={store.id}
            to={`/store/${store.id}`}
            style={{
              display: 'flex',
              gap: 12,
              padding: 12,
              border: '1px solid #eee',
              borderRadius: 16,
              boxShadow: '0 1px 3px rgba(0,0,0,.04)',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <PlaceholderTile emoji={store.logoEmoji} size={56} radius={12} fontSize={26} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, justifyContent: 'center' }}>
              <div style={{ font: `600 14px 'Inter', sans-serif` }}>{store.name}</div>
              <div style={{ font: `12px 'Inter', sans-serif`, color: '#8a8a85' }}>
                ★ {store.rating.toFixed(1)} &nbsp;·&nbsp; {store.etaLabel} &nbsp;·&nbsp; {store.deliveryFeeLabel}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ flex: 1 }} />
      <BottomNav />
    </div>
  );
}
