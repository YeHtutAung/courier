interface QuantityStepperProps {
  quantity: number;
  onChange: (next: number) => void;
  variant?: 'solid' | 'outline' | 'bare';
  size?: 'sm' | 'md';
}

export function QuantityStepper({
  quantity,
  onChange,
  variant = 'outline',
  size = 'sm',
}: QuantityStepperProps) {
  const solid = variant === 'solid';
  const pad = variant === 'bare' ? 0 : size === 'md' ? '8px 18px' : '5px 10px';
  const gap = size === 'md' ? 14 : 8;
  const fontSize = size === 'md' ? 16 : 13;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap,
        borderRadius: 20,
        padding: pad,
        flex: 'none',
        background: solid ? '#1e7a3d' : 'transparent',
        border: solid || variant === 'bare' ? 'none' : '1px solid #e4e4e0',
      }}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(quantity - 1)}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          font: `${fontSize}px 'Inter', sans-serif`,
          color: solid ? '#fff' : '#1a1a1a',
          lineHeight: 1,
        }}
      >
        &minus;
      </button>
      <span
        style={{
          font: `600 ${size === 'md' ? 15 : 12}px 'Inter', sans-serif`,
          color: solid ? '#fff' : '#1a1a1a',
          minWidth: 10,
          textAlign: 'center',
        }}
      >
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(quantity + 1)}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          font: `${fontSize}px 'Inter', sans-serif`,
          color: solid ? '#fff' : '#1a1a1a',
          lineHeight: 1,
        }}
      >
        +
      </button>
    </div>
  );
}
