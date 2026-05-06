import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllIds, getProfileById } from '@/lib/profiles';
import { ProfileDetail } from '@/components/ProfileDetail';

export async function generateStaticParams() {
  return getAllIds().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const profile = getProfileById(params.slug);
  if (!profile) return {};
  return {
    title: `${profile.name} — ${profile.title}`,
    description: profile.bio,
    openGraph: {
      title: `${profile.name} — ${profile.title}`,
      description: profile.bio,
      images: [{ url: profile.image, width: 200, height: 200, alt: profile.name }],
    },
    twitter: {
      card: 'summary',
      title: `${profile.name} — ${profile.title}`,
      description: profile.bio,
    },
  };
}

export default function ProfilePage({ params }: { params: { slug: string } }) {
  const profile = getProfileById(params.slug);
  if (!profile) notFound();
  return <ProfileDetail profile={profile} />;
}
