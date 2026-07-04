import type { CSSProperties } from 'react';

interface PlaceholderTileProps {
  emoji: string;
  size?: number | string;
  radius?: number | string;
  fontSize?: number | string;
  background?: string;
  style?: CSSProperties;
}

export function PlaceholderTile({
  emoji,
  size = '100%',
  radius = 12,
  fontSize,
  background = '#f7f7f5',
  style,
}: PlaceholderTileProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: fontSize ?? (typeof size === 'number' ? size * 0.45 : '1.6em'),
        flex: 'none',
        lineHeight: 1,
        ...style,
      }}
    >
      {emoji}
    </div>
  );
}
