import { Suspense } from 'react';
import { getAllProfiles, getFeaturedProfiles } from '@/lib/profiles';
import { Hero } from '@/components/Hero';
import { FilterPanel } from '@/components/FilterPanel';
import { ProfileGrid } from '@/components/ProfileGrid';
import { FeaturedSection } from '@/components/FeaturedSection';
import { SearchBar } from '@/components/SearchBar';

export const metadata = {
  title: 'ESG & Climate Portfolio Hub — Discover Climate Professionals',
  description:
    'Browse curated portfolios of ESG and climate professionals. Find climate risk analysts, sustainable finance specialists, net zero strategists, carbon market experts and more.',
};

export default function HomePage() {
  const profiles = getAllProfiles();
  const featured = getFeaturedProfiles();

  return (
    <>
      {/* Hero with search */}
      <Suspense>
        <Hero profileCount={profiles.length} />
      </Suspense>

      {/* Search bar below hero (visible on all sizes) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-0 relative z-10">
        <Suspense>
          <SearchBar />
        </Suspense>
      </div>

      {/* Featured professionals */}
      <FeaturedSection profiles={featured} />

      {/* Main directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            All Professionals
          </h2>
          <span className="text-sm text-gray-400 dark:text-gray-500">
            {profiles.length} profiles
          </span>
        </div>

        {/* Filters */}
        <Suspense
          fallback={
            <div className="h-20 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
          }
        >
          <FilterPanel />
        </Suspense>

        {/* Grid */}
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse"
                />
              ))}
            </div>
          }
        >
          <ProfileGrid profiles={profiles} />
        </Suspense>
      </section>
    </>
  );
}
