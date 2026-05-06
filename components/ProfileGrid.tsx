'use client';

import { useSearchParams } from 'next/navigation';
import { ProfileCard } from './ProfileCard';
import type { Profile, FilterState } from '@/types';
import { SearchX } from 'lucide-react';
import Link from 'next/link';

interface ProfileGridProps {
  profiles: Profile[];
}

function clientFilter(profiles: Profile[], filters: Partial<FilterState>): Profile[] {
  return profiles.filter((profile) => {
    const { search, domain, level, region, framework, impactArea, industry } = filters;

    if (search) {
      const q = search.toLowerCase();
      const hit =
        profile.name.toLowerCase().includes(q) ||
        profile.title.toLowerCase().includes(q) ||
        profile.bio.toLowerCase().includes(q) ||
        profile.location.toLowerCase().includes(q) ||
        profile.esgDomain.toLowerCase().includes(q) ||
        profile.skills.some((s) => s.toLowerCase().includes(q)) ||
        profile.frameworks.some((f) => f.toLowerCase().includes(q));
      if (!hit) return false;
    }

    if (domain && profile.esgDomain !== domain) return false;
    if (level && profile.experienceLevel !== level) return false;
    if (region && profile.region !== region) return false;
    if (framework && !profile.frameworks.includes(framework as any)) return false;
    if (impactArea && !profile.impactAreas.includes(impactArea as any)) return false;
    if (industry && !profile.industries.includes(industry as any)) return false;

    return true;
  });
}

export function ProfileGrid({ profiles }: ProfileGridProps) {
  const searchParams = useSearchParams();

  const filters: Partial<FilterState> = {
    search: searchParams.get('q') ?? '',
    domain: (searchParams.get('domain') as any) ?? '',
    level: (searchParams.get('level') as any) ?? '',
    region: (searchParams.get('region') as any) ?? '',
    framework: (searchParams.get('framework') as any) ?? '',
    impactArea: (searchParams.get('impact') as any) ?? '',
    industry: (searchParams.get('industry') as any) ?? '',
  };

  const filtered = clientFilter(profiles, filters);

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <SearchX size={48} className="text-gray-300 dark:text-gray-700 mb-4" />
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
          No profiles found
        </h3>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-6 max-w-xs">
          Try adjusting your search terms or removing some filters.
        </p>
        <Link
          href="/"
          className="text-sm text-brand-green-600 dark:text-brand-green-400 hover:underline font-medium"
        >
          Clear all filters
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Showing <span className="font-semibold text-gray-700 dark:text-gray-300">{filtered.length}</span> of {profiles.length} professionals
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((profile, i) => (
          <ProfileCard key={profile.id} profile={profile} index={i} />
        ))}
      </div>
    </div>
  );
}
