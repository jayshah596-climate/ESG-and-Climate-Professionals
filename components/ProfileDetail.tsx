import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Globe, Linkedin, Github, Download, ArrowLeft, Calendar, Briefcase, Lightbulb } from 'lucide-react';
import type { Profile } from '@/types';
import { FavoriteButton } from './FavoriteButton';

const levelColors: Record<string, string> = {
  Junior: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Mid-Level': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  Senior: 'bg-brand-green-100 text-brand-green-700 dark:bg-brand-green-900/30 dark:text-brand-green-400',
  Principal: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  Executive: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export function ProfileDetail({ profile }: { profile: Profile }) {
  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-brand-green-600 dark:hover:text-brand-green-400 mb-8 transition-colors group"
      >
        <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
        Back to directory
      </Link>

      {/* Profile Header Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <Image
            src={profile.image}
            alt={profile.name}
            width={96}
            height={96}
            className="rounded-2xl ring-4 ring-brand-green-500/20 bg-gray-100 dark:bg-gray-800 flex-shrink-0"
            unoptimized
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                  {profile.name}
                </h1>
                <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 mt-1">
                  {profile.title}
                </p>
                <div className="flex items-center gap-1.5 text-sm text-gray-400 mt-2">
                  <MapPin size={14} />
                  {profile.location}
                </div>
              </div>
              <FavoriteButton profileId={profile.id} />
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-brand-green-100 dark:bg-brand-green-900/30 text-brand-green-700 dark:text-brand-green-400 border border-brand-green-200 dark:border-brand-green-800/50">
                {profile.esgDomain}
              </span>
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${levelColors[profile.experienceLevel]}`}>
                {profile.experienceLevel}
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                {profile.region}
              </span>
            </div>
          </div>
        </div>

        {/* Action links */}
        <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
          {profile.links.portfolio && (
            <a
              href={profile.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-green-600 dark:hover:text-brand-green-400 transition-colors font-medium"
            >
              <Globe size={15} /> Website
            </a>
          )}
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-blue-600 dark:hover:text-brand-blue-400 transition-colors font-medium"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
          )}
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
            >
              <Github size={15} /> GitHub
            </a>
          )}
          {profile.links.cv && (
            <a
              href={profile.links.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white bg-brand-green-600 hover:bg-brand-green-700 px-4 py-1.5 rounded-lg transition-colors font-semibold ml-auto"
            >
              <Download size={15} /> Download CV
            </a>
          )}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-brand-green-500/10 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-brand-green-500"></span>
              </span>
              About
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{profile.fullBio}</p>
          </section>

          {/* Experience Timeline */}
          <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Briefcase size={18} className="text-brand-blue-500" />
              Experience
            </h2>
            <ol className="relative border-l-2 border-brand-green-200 dark:border-brand-green-900 ml-3 space-y-7">
              {profile.experience.map((exp, i) => (
                <li key={i} className="ml-6">
                  <div className="absolute -left-[11px] w-5 h-5 bg-brand-green-500 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-gray-900 shadow-sm">
                    <Calendar size={10} className="text-white" />
                  </div>
                  <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mb-1">
                    {exp.startYear} — {exp.endYear}
                  </p>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="text-sm font-medium text-brand-green-600 dark:text-brand-green-400 mb-1.5">
                    {exp.organization}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {exp.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Projects */}
          <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-5 flex items-center gap-2">
              <Lightbulb size={18} className="text-yellow-500" />
              Projects &amp; Case Studies
            </h2>
            <div className="space-y-5">
              {profile.projects.map((project, i) => (
                <div
                  key={i}
                  className="border border-gray-100 dark:border-gray-800 rounded-xl p-5 hover:border-brand-green-200 dark:hover:border-brand-green-800/50 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-start gap-2 bg-brand-green-50 dark:bg-brand-green-900/10 rounded-lg px-3 py-2 mb-3 border border-brand-green-100 dark:border-brand-green-900/30">
                    <span className="text-xs font-semibold text-brand-green-700 dark:text-brand-green-400 shrink-0 mt-0.5">
                      Outcome:
                    </span>
                    <span className="text-xs text-brand-green-700 dark:text-brand-green-400">
                      {project.outcome}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Skills */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">
              Skills &amp; Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">
              ESG Frameworks
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.frameworks.map((fw) => (
                <span
                  key={fw}
                  className="text-xs px-2.5 py-1 rounded-lg bg-brand-green-100 dark:bg-brand-green-900/30 text-brand-green-700 dark:text-brand-green-400 font-semibold"
                >
                  {fw}
                </span>
              ))}
            </div>
          </div>

          {/* Impact Areas */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">
              Impact Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.impactAreas.map((area) => (
                <span
                  key={area}
                  className="text-xs px-2.5 py-1 rounded-lg bg-brand-blue-100 dark:bg-brand-blue-900/30 text-brand-blue-700 dark:text-brand-blue-400 font-medium"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Industries */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">
              Industries
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.industries.map((ind) => (
                <span
                  key={ind}
                  className="text-xs px-2.5 py-1 rounded-lg bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 font-medium"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          {profile.links.linkedin && (
            <div className="bg-gradient-to-br from-brand-green-500 to-brand-blue-500 rounded-2xl p-5 text-white">
              <h3 className="font-bold text-sm mb-2">Connect with {profile.name.split(' ')[0]}</h3>
              <p className="text-xs text-white/80 mb-4">
                Reach out via LinkedIn to discuss ESG opportunities and collaborations.
              </p>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-semibold transition-colors backdrop-blur-sm"
              >
                <Linkedin size={15} /> Connect on LinkedIn
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
