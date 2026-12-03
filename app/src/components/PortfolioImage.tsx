import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { PortfolioItem } from '../types';
import { withBase } from '../utils/paths';

interface PortfolioImageProps {
  item: PortfolioItem;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function PortfolioImage({
  item,
  alt,
  className,
  style,
  loading = 'eager',
  fetchPriority,
}: PortfolioImageProps) {
  const [useFallback, setUseFallback] = useState(false);
  const src = !useFallback && item.thumbnailUrl ? item.thumbnailUrl : withBase(item.image);

  return (
    <img
      src={src}
      alt={alt ?? `${item.title} — ${item.artistOrClient}`}
      className={className}
      style={style}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={() => {
        if (!useFallback && item.thumbnailUrl) {
          setUseFallback(true);
        }
      }}
    />
  );
}
