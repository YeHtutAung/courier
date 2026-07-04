import { BottomNav } from '../components/BottomNav';

export function ComingSoon({ label }: { label: string }) {
  return (
    <div className="screen">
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
        <div style={{ fontSize: 32 }}>🛠️</div>
        <div style={{ font: `600 16px 'Inter', sans-serif` }}>{label}</div>
        <div style={{ font: `13px 'Inter', sans-serif`, color: '#8a8a85' }}>
          This section isn&rsquo;t part of the wireframe yet.
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
