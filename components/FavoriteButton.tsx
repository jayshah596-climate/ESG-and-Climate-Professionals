'use client';

import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface FavoriteButtonProps {
  profileId: string;
  small?: boolean;
}

export function FavoriteButton({ profileId, small = false }: FavoriteButtonProps) {
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const favorites: string[] = JSON.parse(localStorage.getItem('esg-favorites') ?? '[]');
    setSaved(favorites.includes(profileId));
  }, [profileId]);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const favorites: string[] = JSON.parse(localStorage.getItem('esg-favorites') ?? '[]');
    const next = saved
      ? favorites.filter((id) => id !== profileId)
      : [...favorites, profileId];
    localStorage.setItem('esg-favorites', JSON.stringify(next));
    setSaved(!saved);
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-label={saved ? 'Remove from favorites' : 'Save to favorites'}
      className={cn(
        'rounded-full transition-all',
        small ? 'p-1' : 'p-2',
        saved
          ? 'text-red-500 bg-red-50 dark:bg-red-950/30'
          : 'text-gray-300 dark:text-gray-600 hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20'
      )}
    >
      <Heart size={small ? 13 : 18} className={saved ? 'fill-current' : ''} />
    </button>
  );
}
