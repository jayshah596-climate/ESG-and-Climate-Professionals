import Link from 'next/link';
import { Leaf, Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-green-500 to-brand-blue-500 flex items-center justify-center">
                <Leaf className="text-white" size={16} />
              </div>
              <span className="gradient-text">ESG &amp; Climate Hub</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              A curated directory of sustainability leaders, climate analysts, and ESG professionals driving the transition to a net-zero economy.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Directory</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="hover:text-brand-green-600 dark:hover:text-brand-green-400 transition-colors">Browse All Profiles</Link></li>
              <li><Link href="/?domain=Climate+Risk" className="hover:text-brand-green-600 dark:hover:text-brand-green-400 transition-colors">Climate Risk</Link></li>
              <li><Link href="/?domain=Sustainable+Finance" className="hover:text-brand-green-600 dark:hover:text-brand-green-400 transition-colors">Sustainable Finance</Link></li>
              <li><Link href="/?domain=Carbon+Markets" className="hover:text-brand-green-600 dark:hover:text-brand-green-400 transition-colors">Carbon Markets</Link></li>
              <li><Link href="/?domain=ESG+Reporting" className="hover:text-brand-green-600 dark:hover:text-brand-green-400 transition-colors">ESG Reporting</Link></li>
            </ul>
          </div>

          {/* Add profile */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Join the Hub</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Are you an ESG or climate professional? Get featured in our directory.
            </p>
            <Link
              href="/submit/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-semibold transition-colors"
            >
              Submit Your Profile
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} ESG &amp; Climate Portfolio Hub. Built for the transition.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-green-500 animate-pulse-slow"></span>
            Profiles updated regularly
          </div>
        </div>
      </div>
    </footer>
  );
}
