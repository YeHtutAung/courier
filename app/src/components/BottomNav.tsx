import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/', label: 'Home', icon: '⌂', end: true },
  { to: '/search', label: 'Search', icon: '🔍', end: false },
  { to: '/orders', label: 'Orders', icon: '📋', end: false },
  { to: '/cart', label: 'Cart', icon: '🛒', end: false },
  { to: '/profile', label: 'Profile', icon: '👤', end: false },
];

export function BottomNav() {
  return (
    <div
      style={{
        position: 'sticky',
        bottom: 0,
        background: '#fff',
        borderTop: '1px solid #eee',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '10px 0 8px',
        flex: 'none',
      }}
    >
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          style={{ textDecoration: 'none' }}
        >
          {({ isActive }) => (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
              }}
            >
              <div style={{ fontSize: 18, color: isActive ? '#1e7a3d' : '#c4c4bf' }}>
                {tab.icon}
              </div>
              <div
                style={{
                  font: `500 10px 'Inter', sans-serif`,
                  color: isActive ? '#1e7a3d' : '#b5b5b0',
                }}
              >
                {tab.label}
              </div>
            </div>
          )}
        </NavLink>
      ))}
    </div>
  );
}
