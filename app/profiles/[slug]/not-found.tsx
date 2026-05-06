import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function ProfileNotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-green-500 to-brand-blue-500 flex items-center justify-center mb-6">
        <Leaf className="text-white" size={28} />
      </div>
      <h1 className="text-5xl font-extrabold gradient-text mb-4">404</h1>
      <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
        Profile not found
      </p>
      <p className="text-gray-400 dark:text-gray-500 mb-8 max-w-sm">
        This professional may not exist or their profile may have been removed from the hub.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-brand-green-600 hover:bg-brand-green-700 text-white rounded-xl font-semibold transition-colors"
      >
        Back to Directory
      </Link>
    </div>
  );
}
