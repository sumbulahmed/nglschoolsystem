import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { montessoriLevels, schoolDivisions } from '../../data/homeData';
import SectionHeading from '../common/SectionHeading';

export default function AcademicSections() {
  return (
    <section
      aria-labelledby="academics-heading"
      className="border-y border-rule bg-surface py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Academic Structure"
            title="Montessori to Matric Education"
            description="A continuous English-medium progression from Playgroup and Montessori years through Primary, Middle, and Secondary Matriculation under BSEK Karachi."
            headingId="academics-heading"
          />
          <Link
            to="/academics"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-sky"
          >
            Full Academic Overview
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Part 1: Montessori Levels — Structured Horizontal Progression */}
        <div className="mt-10 border border-rule bg-white">
          <div className="border-b border-rule border-l-4 border-l-gold px-6 py-5 sm:px-8">
            <p className="text-xs font-semibold tracking-[0.12em] text-sky-dark uppercase">
              Early Years
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-navy">
              Montessori Section
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {montessoriLevels.map((level) => (
              <div key={level.name} className="bg-white p-6">
                <span className="font-serif text-xs font-semibold text-sky">
                  {level.step}
                </span>
                <h4 className="mt-1.5 font-serif text-base font-semibold text-navy">
                  {level.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {level.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Primary, Middle & Secondary — Ruled 3-Column Table */}
        <div className="mt-6 border border-rule bg-white">
          <div className="grid grid-cols-1 divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
            {schoolDivisions.map((division) => (
              <article key={division.id} className="flex flex-col p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.12em] text-sky-dark uppercase">
                  {division.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy">
                  {division.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {division.description}
                </p>

                {division.groups && (
                  <div className="mt-5 border-t border-rule pt-4">
                    <p className="text-xs font-semibold tracking-wider text-navy uppercase">
                      Matric Groups
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {division.groups.map((group) => (
                        <li
                          key={group}
                          className="border border-navy/20 bg-surface px-3 py-1 text-xs font-medium text-navy"
                        >
                          {group}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
