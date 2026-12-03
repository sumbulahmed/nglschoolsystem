/**
 * Confirmed educational content for NGL School System.
 * All data reflects only verified school facts; unconfirmed items are omitted
 * or represented through clean, minimal placeholders.
 */

export const montessoriLevels = [
  {
    step: '01',
    name: 'Playgroup',
    note: 'Early introduction to structured school routines, social comfort, and guided activity.',
  },
  {
    step: '02',
    name: 'Montessori Reception',
    note: 'Developing early listening, speaking, motor coordination, and classroom readiness.',
  },
  {
    step: '03',
    name: 'Montessori 1',
    note: 'Foundational English literacy, early numeracy, and independent learning habits.',
  },
  {
    step: '04',
    name: 'Montessori Advance',
    note: 'Consolidating reading, writing, and conceptual skills for transition into Primary school.',
  },
];

export const schoolDivisions = [
  {
    id: 'primary',
    title: 'Primary Section',
    subtitle: 'Foundational Academic Years',
    description:
      'English-medium instruction focused on reading comprehension, writing clarity, core mathematics, general science, and disciplined study habits.',
  },
  {
    id: 'middle',
    title: 'Middle Section',
    subtitle: 'Concept Depth & Preparation',
    description:
      'Expanding subject knowledge across core disciplines while developing analytical thinking, structured writing, and readiness for Secondary studies.',
  },
  {
    id: 'secondary',
    title: 'Secondary Section (Matric)',
    subtitle: 'Board of Secondary Education Karachi (BSEK)',
    description:
      'Focused Matriculation preparation under BSEK with two academic groups: Science and Computer Science.',
    groups: ['Science', 'Computer Science'],
  },
];

export const schoolObjectives = [
  {
    number: '01',
    title: 'Quality Education',
    description:
      'Maintaining clear academic standards across every level from Playgroup through Matriculation.',
  },
  {
    number: '02',
    title: 'Character Building',
    description:
      'Encouraging honesty, respect, responsibility, and thoughtful conduct in daily school life.',
  },
  {
    number: '03',
    title: 'Islamic and Moral Values',
    description:
      'Nurturing sound ethical awareness alongside dedicated Qanoon-e-Shariyat classes.',
  },
  {
    number: '04',
    title: 'Modern Learning',
    description:
      'Supporting structured, contemporary English-medium learning that prepares students for future study.',
  },
  {
    number: '05',
    title: 'Overall Personality Development',
    description:
      'Helping students grow in confidence, communication, and balanced personal development.',
  },
];

export const homeHeroData = {
  eyebrow: 'Karachi, Pakistan · Established 2017',
  heading: 'NGL School System',
  lead: 'An English-medium school in Karachi offering structured education from Playgroup to Matric under the Board of Secondary Education Karachi (BSEK).',
  facts: [
    { label: 'Established', value: '2017' },
    { label: 'Education Level', value: 'Playgroup to Matric' },
    { label: 'Medium', value: 'English' },
    { label: 'Affiliation', value: 'BSEK Karachi' },
  ],
};

export const homeIntroData = {
  eyebrow: 'About the School',
  heading: 'Structured Schooling in Karachi Since 2017',
  paragraphs: [
    'Established in 2017, NGL School System provides English-medium education in Karachi from Playgroup through Secondary Matriculation. Our academic structure guides students step by step from early Montessori years into Primary, Middle, and Secondary studies.',
    'Alongside core academic preparation affiliated with the Board of Secondary Education Karachi (BSEK), students attend Qanoon-e-Shariyat classes that support moral understanding, personal discipline, and Islamic values.',
  ],
};

export const homePillarsData = {
  eyebrow: 'Academic Character',
  heading: 'English-Medium Standards Grounded in Moral Values',
  items: [
    {
      title: 'English-Medium Education',
      description:
        'English is the medium of instruction across classes, supporting clear comprehension, expression, and academic readiness from early years onward.',
    },
    {
      title: 'BSEK Matriculation — Science & Computer Science',
      description:
        'Secondary students prepare under the Board of Secondary Education Karachi (BSEK) with options in the Science and Computer Science groups.',
    },
    {
      title: 'Qanoon-e-Shariyat Classes',
      description:
        'Dedicated Islamic education classes form an integral part of school life, reinforcing Islamic teachings, ethics, and everyday moral conduct.',
    },
  ],
};

export const facilitiesSlots = [
  {
    id: 'classrooms',
    title: 'Classrooms & Learning Spaces',
    status: 'Details to be updated by school administration',
  },
  {
    id: 'montessori-wing',
    title: 'Montessori Section Spaces',
    status: 'Details to be updated by school administration',
  },
  {
    id: 'academic-labs',
    title: 'Science & Computer Learning Support',
    status: 'Details to be updated by school administration',
  },
  {
    id: 'campus-environment',
    title: 'Campus Environment & Student Areas',
    status: 'Details to be updated by school administration',
  },
];

export const newsPlaceholderSlots = [
  {
    id: 'notice-1',
    category: 'School Notice',
    title: 'Official school announcements will be published here',
    summary:
      'Check back for verified academic updates, circulars, and notices issued by NGL School System.',
  },
  {
    id: 'notice-2',
    category: 'Campus Events',
    title: 'Upcoming school activities and gatherings',
    summary:
      'Verified event schedules and highlights from student activities will appear in this section once published.',
  },
];
