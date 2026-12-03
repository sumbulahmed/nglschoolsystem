import { schoolObjectives } from '../../data/homeData';
import SectionHeading from '../common/SectionHeading';

export default function ObjectivesSection() {
  return (
    <section
      aria-labelledby="objectives-heading"
      className="border-y border-rule bg-surface py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="School Objectives"
              title="What Guides Education at NGL"
              description="Five core principles shape our daily teaching, student guidance, and school culture."
              headingId="objectives-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-rule border-t border-b border-rule bg-white">
              {schoolObjectives.map((objective) => (
                <li
                  key={objective.number}
                  className="grid grid-cols-1 gap-2 px-6 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-serif text-sm font-semibold text-sky sm:col-span-1">
                    {objective.number}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-navy sm:col-span-4">
                    {objective.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted sm:col-span-7">
                    {objective.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
