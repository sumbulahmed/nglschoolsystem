import { homePillarsData } from '../../data/homeData';
import { siteAssets } from '../../assets';
import SectionHeading from '../common/SectionHeading';
import MediaFrame from '../common/MediaFrame';

export default function AcademicCharacterSection() {
  const classroomAsset = siteAssets.academicsFeature;

  return (
    <section
      aria-labelledby="character-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Replaceable Classroom Photograph */}
          <div className="lg:col-span-5">
            <MediaFrame
              src={classroomAsset.src}
              alt={classroomAsset.alt}
              label={classroomAsset.label}
              note={classroomAsset.note}
              aspect="aspect-[4/3]"
            />
          </div>

          {/* Structured Editorial Highlights */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={homePillarsData.eyebrow}
              title={homePillarsData.heading}
              headingId="character-heading"
            />

            <div className="mt-8 divide-y divide-rule border-t border-rule">
              {homePillarsData.items.map((item) => (
                <div key={item.title} className="py-5 first:pt-5 last:pb-0">
                  <h3 className="font-serif text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
