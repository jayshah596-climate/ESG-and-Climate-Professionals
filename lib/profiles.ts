import profilesData from '@/data/profiles.json';
import type { Profile, FilterState } from '@/types';

const profiles: Profile[] = profilesData as Profile[];

export function getAllProfiles(): Profile[] {
  return profiles;
}

export function getProfileById(id: string): Profile | undefined {
  return profiles.find((p) => p.id === id);
}

export function getAllIds(): string[] {
  return profiles.map((p) => p.id);
}

export function getFeaturedProfiles(): Profile[] {
  return profiles.filter((p) => p.featured);
}

export function filterProfiles(filters: Partial<FilterState>, source: Profile[] = profiles): Profile[] {
  return source.filter((profile) => {
    const { search, domain, level, region, framework, impactArea, industry } = filters;

    if (search) {
      const q = search.toLowerCase();
      const matches =
        profile.name.toLowerCase().includes(q) ||
        profile.title.toLowerCase().includes(q) ||
        profile.bio.toLowerCase().includes(q) ||
        profile.location.toLowerCase().includes(q) ||
        profile.skills.some((s) => s.toLowerCase().includes(q)) ||
        profile.esgDomain.toLowerCase().includes(q);
      if (!matches) return false;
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
