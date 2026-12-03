import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ title, lead, breadcrumb }) {
  return (
    <section className="border-b-2 border-gold bg-navy text-white">
      <div className="section-container py-12 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-300">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-gold">{breadcrumb || title}</span>
        </nav>

        <h1 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>

        {lead && (
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:text-base">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
