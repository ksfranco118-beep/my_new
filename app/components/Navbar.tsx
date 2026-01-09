import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold text-slate-900 dark:text-slate-50">
                Portfolio
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="#about" className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50">
              À propos
            </Link>
            <Link href="#projects" className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50">
              Projets
            </Link>
            <Link href="#contact" className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}