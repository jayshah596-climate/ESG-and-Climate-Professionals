'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { useTransition } from 'react';
import type { ESGDomain, ExperienceLevel, Region, ESGFramework, ImpactArea, Industry } from '@/types';

const DOMAINS: ESGDomain[] = [
  'Climate Risk',
  'Sustainable Finance',
  'Carbon Markets',
  'ESG Reporting',
  'Nature & Biodiversity',
  'Climate Tech',
  'Net Zero Strategy',
  'Sustainable Infrastructure',
  'Climate Data & Analytics',
];

const LEVELS: ExperienceLevel[] = ['Junior', 'Mid-Level', 'Senior', 'Principal', 'Executive'];

const REGIONS: Region[] = [
  'Europe',
  'North America',
  'Asia Pacific',
  'Latin America',
  'Middle East & Africa',
  'Global',
];

const FRAMEWORKS: ESGFramework[] = ['TCFD', 'ISSB', 'GRI', 'SASB', 'EU Taxonomy', 'CSRD', 'CDP', 'TNFD', 'SBTi', 'PRI'];

const IMPACT_AREAS: ImpactArea[] = ['Mitigation', 'Adaptation', 'Biodiversity', 'Just Transition', 'Circular Economy', 'Water Security'];

const INDUSTRIES: Industry[] = ['Energy', 'Finance', 'Infrastructure', 'Maritime', 'Agriculture', 'Real Estate', 'Technology', 'Manufacturing', 'Consulting', 'Public Sector'];

const FILTER_KEYS = ['domain', 'level', 'region', 'framework', 'impact', 'industry'];

interface SelectProps {
  label: string;
  paramKey: string;
  options: string[];
  value: string;
  onChange: (key: string, val: string) => void;
}

function FilterSelect({ label, paramKey, options, value, onChange }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(paramKey, e.target.value)}
        className="text-sm border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2.5 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all cursor-pointer"
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FilterPanel() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const setFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    startTransition(() => {
      router.push(`/?${params.toString()}`, { scroll: false });
    });
  };

  const clearAll = () => {
    const q = searchParams.get('q');
    startTransition(() => {
      router.push(q ? `/?q=${q}` : '/', { scroll: false });
    });
  };

  const hasFilters = FILTER_KEYS.some((k) => searchParams.has(k));

  const activeCount = FILTER_KEYS.filter((k) => searchParams.has(k)).length;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
          <SlidersHorizontal size={16} className="text-brand-green-500" />
          Filters
          {activeCount > 0 && (
            <span className="ml-1 px-2 py-0.5 text-xs rounded-full bg-brand-green-500 text-white">
              {activeCount}
            </span>
          )}
        </div>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors font-medium"
          >
            <X size={12} />
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <FilterSelect
          label="ESG Domain"
          paramKey="domain"
          options={DOMAINS}
          value={searchParams.get('domain') ?? ''}
          onChange={setFilter}
        />
        <FilterSelect
          label="Experience"
          paramKey="level"
          options={LEVELS}
          value={searchParams.get('level') ?? ''}
          onChange={setFilter}
        />
        <FilterSelect
          label="Region"
          paramKey="region"
          options={REGIONS}
          value={searchParams.get('region') ?? ''}
          onChange={setFilter}
        />
        <FilterSelect
          label="Framework"
          paramKey="framework"
          options={FRAMEWORKS}
          value={searchParams.get('framework') ?? ''}
          onChange={setFilter}
        />
        <FilterSelect
          label="Impact Area"
          paramKey="impact"
          options={IMPACT_AREAS}
          value={searchParams.get('impact') ?? ''}
          onChange={setFilter}
        />
        <FilterSelect
          label="Industry"
          paramKey="industry"
          options={INDUSTRIES}
          value={searchParams.get('industry') ?? ''}
          onChange={setFilter}
        />
      </div>
    </div>
  );
}
