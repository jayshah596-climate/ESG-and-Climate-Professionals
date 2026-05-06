import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/SubmissionForm';
import { Leaf, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Add Your Profile',
  description:
    'Submit your ESG or climate professional portfolio to be featured in the ESG & Climate Portfolio Hub.',
};

const benefits = [
  'Featured alongside leading climate professionals',
  'Discoverable by recruiters and collaborators',
  'Showcase your ESG frameworks and projects',
  'Build your climate professional network',
];

export default function SubmitPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-brand-green-50/30 dark:from-gray-950 dark:to-brand-green-950/10 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — info panel */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-green-500 to-brand-blue-500 flex items-center justify-center">
                  <Leaf className="text-white" size={18} />
                </div>
                <span className="font-bold text-lg gradient-text">ESG &amp; Climate Hub</span>
              </div>

              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
                Join the global directory of ESG professionals
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                Add your profile to connect with recruiters, collaborators, and the broader ESG &amp; climate community.
              </p>

              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-brand-green-500 flex-shrink-0 mt-0.5"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-4 rounded-xl bg-brand-green-50 dark:bg-brand-green-900/20 border border-brand-green-200 dark:border-brand-green-800/50">
                <p className="text-xs text-brand-green-700 dark:text-brand-green-400 leading-relaxed">
                  <strong>No account needed.</strong> Submissions are reviewed and added within 48 hours. Your data is stored locally in your browser until reviewed.
                </p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                Your Profile Details
              </h2>
              <SubmissionForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
