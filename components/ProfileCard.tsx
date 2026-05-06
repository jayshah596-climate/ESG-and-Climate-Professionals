'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Globe, Linkedin, Github, Star } from 'lucide-react';
import type { Profile } from '@/types';
import { FavoriteButton } from './FavoriteButton';

const levelColors: Record<string, string> = {
  Junior: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Mid-Level': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  Senior: 'bg-brand-green-100 text-brand-green-700 dark:bg-brand-green-900/30 dark:text-brand-green-400',
  Principal: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  Executive: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

interface ProfileCardProps {
  profile: Profile;
  index?: number;
}

export function ProfileCard({ profile, index = 0 }: ProfileCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
      className="group gradient-border bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden card-hover"
    >
      <Link href={`/profiles/${profile.id}/`} className="block p-5">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative flex-shrink-0">
            <Image
              src={profile.image}
              alt={profile.name}
              width={56}
              height={56}
              className="rounded-xl object-cover ring-2 ring-brand-green-500/20 bg-gray-100 dark:bg-gray-800"
              unoptimized
            />
            {profile.featured && (
              <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 rounded-full p-0.5 shadow-sm">
                <Star size={9} className="text-yellow-900 fill-yellow-900" />
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 dark:text-white truncate group-hover:text-brand-green-600 dark:group-hover:text-brand-green-400 transition-colors text-[15px]">
              {profile.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{profile.title}</p>
            <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 mt-1">
              <MapPin size={11} />
              <span className="truncate">{profile.location}</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${levelColors[profile.experienceLevel]}`}
            >
              {profile.experienceLevel}
            </span>
            <FavoriteButton profileId={profile.id} small />
          </div>
        </div>

        {/* Domain badge */}
        <div className="mb-3">
          <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-brand-green-50 dark:bg-brand-green-900/20 text-brand-green-700 dark:text-brand-green-400 border border-brand-green-200 dark:border-brand-green-800/50">
            {profile.esgDomain}
          </span>
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
          {profile.bio}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {profile.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
            >
              {skill}
            </span>
          ))}
          {profile.skills.length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-400">
              +{profile.skills.length - 4} more
            </span>
          )}
        </div>

        {/* Frameworks row */}
        <div className="flex flex-wrap gap-1 mb-4">
          {profile.frameworks.slice(0, 3).map((fw) => (
            <span
              key={fw}
              className="text-xs px-2 py-0.5 rounded-md bg-brand-blue-50 dark:bg-brand-blue-900/20 text-brand-blue-600 dark:text-brand-blue-400 font-medium"
            >
              {fw}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-gray-800">
          {profile.links.portfolio && (
            <a
              href={profile.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-gray-400 hover:text-brand-green-500 dark:hover:text-brand-green-400 transition-colors"
              aria-label="Portfolio website"
            >
              <Globe size={15} />
            </a>
          )}
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-gray-400 hover:text-brand-blue-500 dark:hover:text-brand-blue-400 transition-colors"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={15} />
            </a>
          )}
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
              aria-label="GitHub profile"
            >
              <Github size={15} />
            </a>
          )}
          <span className="ml-auto text-xs text-brand-blue-600 dark:text-brand-blue-400 font-medium group-hover:underline">
            View profile →
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
