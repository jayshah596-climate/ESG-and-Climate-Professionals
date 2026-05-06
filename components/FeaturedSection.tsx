import { Star } from 'lucide-react';
import { ProfileCard } from './ProfileCard';
import type { Profile } from '@/types';

interface FeaturedSectionProps {
  profiles: Profile[];
}

export function FeaturedSection({ profiles }: FeaturedSectionProps) {
  if (profiles.length === 0) return null;

  return (
    <section className="py-12 bg-gradient-to-b from-brand-green-50/50 to-transparent dark:from-brand-green-950/10 dark:to-transparent border-b border-gray-100 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Star size={18} className="text-yellow-500 fill-yellow-400" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Top Voices in Climate
            </h2>
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500 px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800">
            Featured
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {profiles.slice(0, 4).map((profile, i) => (
            <ProfileCard key={profile.id} profile={profile} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
