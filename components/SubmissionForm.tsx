'use client';

import { useState } from 'react';
import { CheckCircle, Copy, Check } from 'lucide-react';

const ESG_DOMAINS = [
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

const EXPERIENCE_LEVELS = ['Junior', 'Mid-Level', 'Senior', 'Principal', 'Executive'];
const REGIONS = ['Europe', 'North America', 'Asia Pacific', 'Latin America', 'Middle East & Africa', 'Global'];

interface FormData {
  name: string;
  role: string;
  esgDomain: string;
  experienceLevel: string;
  region: string;
  location: string;
  bio: string;
  portfolio: string;
  linkedin: string;
  github: string;
}

const initial: FormData = {
  name: '',
  role: '',
  esgDomain: '',
  experienceLevel: '',
  region: '',
  location: '',
  bio: '',
  portfolio: '',
  linkedin: '',
  github: '',
};

export function SubmissionForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.role.trim()) newErrors.role = 'Role is required';
    if (!form.esgDomain) newErrors.esgDomain = 'Please select a domain';
    if (!form.bio.trim() || form.bio.trim().length < 50)
      newErrors.bio = 'Bio must be at least 50 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const generateJSON = () => {
    const id = form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return JSON.stringify(
      {
        id,
        name: form.name,
        title: form.role,
        bio: form.bio,
        fullBio: form.bio,
        location: form.location || 'Remote',
        region: form.region || 'Global',
        esgDomain: form.esgDomain,
        experienceLevel: form.experienceLevel || 'Mid-Level',
        skills: [],
        frameworks: [],
        impactAreas: [],
        industries: [],
        featured: false,
        joinedDate: new Date().toISOString().split('T')[0],
        image: `https://api.dicebear.com/7.x/personas/svg?seed=${encodeURIComponent(form.name)}&backgroundColor=d1fae5`,
        links: {
          ...(form.portfolio && { portfolio: form.portfolio }),
          ...(form.linkedin && { linkedin: form.linkedin }),
          ...(form.github && { github: form.github }),
        },
        experience: [],
        projects: [],
      },
      null,
      2
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const submissions = JSON.parse(localStorage.getItem('esg-pending-submissions') ?? '[]');
    submissions.push({ ...form, submittedAt: new Date().toISOString() });
    localStorage.setItem('esg-pending-submissions', JSON.stringify(submissions));
    setSubmitted(true);
  };

  const copyJSON = async () => {
    await navigator.clipboard.writeText(generateJSON());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (submitted) {
    const json = generateJSON();
    return (
      <div>
        <div className="text-center mb-8">
          <CheckCircle size={56} className="text-brand-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Profile Submitted!
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Your profile has been saved and is pending review. Here is your profile JSON — you can also{' '}
            <a
              href="https://github.com/jayshah596-climate/esg-and-climate-professionals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green-600 dark:text-brand-green-400 hover:underline font-medium"
            >
              open a PR on GitHub
            </a>{' '}
            to get added directly.
          </p>
        </div>

        <div className="relative">
          <button
            onClick={copyJSON}
            className="absolute top-3 right-3 flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
          >
            {copied ? <Check size={13} className="text-brand-green-500" /> : <Copy size={13} />}
            {copied ? 'Copied!' : 'Copy JSON'}
          </button>
          <pre className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl p-5 pt-10 text-xs text-gray-600 dark:text-gray-400 overflow-auto max-h-96 leading-relaxed">
            {json}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Dr. Jane Smith"
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
      </div>

      {/* Role */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Role / Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="role"
          value={form.role}
          onChange={handleChange}
          placeholder="Climate Risk Analyst"
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
        />
        {errors.role && <p className="text-xs text-red-500 mt-1">{errors.role}</p>}
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* ESG Domain */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            ESG Domain <span className="text-red-500">*</span>
          </label>
          <select
            name="esgDomain"
            value={form.esgDomain}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-700 dark:text-gray-300"
          >
            <option value="">Select domain...</option>
            {ESG_DOMAINS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errors.esgDomain && <p className="text-xs text-red-500 mt-1">{errors.esgDomain}</p>}
        </div>

        {/* Experience Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Experience Level
          </label>
          <select
            name="experienceLevel"
            value={form.experienceLevel}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-700 dark:text-gray-300"
          >
            <option value="">Select level...</option>
            {EXPERIENCE_LEVELS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Location
          </label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="London, UK"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
          />
        </div>

        {/* Region */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Region
          </label>
          <select
            name="region"
            value={form.region}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-700 dark:text-gray-300"
          >
            <option value="">Select region...</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bio */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Short Bio <span className="text-red-500">*</span>
        </label>
        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          rows={4}
          placeholder="Describe your ESG expertise and key achievements in 2-3 sentences (min 50 characters)..."
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all resize-none text-gray-900 dark:text-white placeholder:text-gray-400"
        />
        <div className="flex justify-between mt-1">
          {errors.bio ? (
            <p className="text-xs text-red-500">{errors.bio}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-gray-400">{form.bio.length} chars</span>
        </div>
      </div>

      {/* Links */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Portfolio / Website</label>
            <input
              type="url"
              name="portfolio"
              value={form.portfolio}
              onChange={handleChange}
              placeholder="https://yoursite.com"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">LinkedIn URL</label>
            <input
              type="url"
              name="linkedin"
              value={form.linkedin}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/..."
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">GitHub URL</label>
            <input
              type="url"
              name="github"
              value={form.github}
              onChange={handleChange}
              placeholder="https://github.com/..."
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-green-500 to-brand-blue-500 hover:from-brand-green-600 hover:to-brand-blue-600 text-white font-semibold text-sm transition-all shadow-lg hover:shadow-xl"
      >
        Submit Profile
      </button>

      <p className="text-xs text-center text-gray-400">
        All submissions are reviewed before appearing on the hub.
      </p>
    </form>
  );
}
