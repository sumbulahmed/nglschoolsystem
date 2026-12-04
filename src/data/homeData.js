/**
 * Confirmed educational content for NGL School System.
 * All entries strictly reflect verified school details.
 */

export const montessoriLevels = [
  {
    step: '01',
    name: 'Playgroup',
    note: 'A gentle introduction to school routines, social interaction, and guided early childhood activities.',
  },
  {
    step: '02',
    name: 'Montessori Reception',
    note: 'Building listening, speaking, motor coordination, and structured classroom readiness.',
  },
  {
    step: '03',
    name: 'Montessori 1',
    note: 'Developing foundational English literacy, early numeracy, and independent study habits.',
  },
  {
    step: '04',
    name: 'Montessori Advance',
    note: 'Strengthening reading, writing, and conceptual understanding for a confident transition into Primary classes.',
  },
];

export const schoolDivisions = [
  {
    id: 'primary',
    title: 'Primary Section',
    subtitle: 'Foundational Academic Years',
    description:
      'English-medium instruction focused on reading comprehension, clear writing, core mathematics, general science, social studies, and steady daily study habits.',
  },
  {
    id: 'middle',
    title: 'Middle Section',
    subtitle: 'Concept Depth & Readiness',
    description:
      'Broadening subject knowledge across core disciplines while encouraging analytical thinking, structured expression, and preparation for Secondary classes.',
  },
  {
    id: 'secondary',
    title: 'Secondary Section (Matric)',
    subtitle: 'Board of Secondary Education Karachi (BSEK)',
    description:
      'Focused Matriculation preparation under the Board of Secondary Education Karachi (BSEK), offered in both the Science and Computer Science groups.',
    groups: ['Science', 'Computer Science'],
  },
];

export const schoolObjectives = [
  {
    number: '01',
    title: 'Quality Education',
    description:
      'Maintaining dependable academic standards across every stage from Montessori through Matriculation.',
  },
  {
    number: '02',
    title: 'Character Building',
    description:
      'Encouraging honesty, respect, discipline, and responsible conduct in everyday school life.',
  },
  {
    number: '03',
    title: 'Islamic and Moral Values',
    description:
      'Nurturing strong ethical awareness alongside dedicated Qanoon-e-Shariyat classes.',
  },
  {
    number: '04',
    title: 'Modern Learning',
    description:
      'Supporting structured English-medium learning that prepares students for higher study and practical life.',
  },
  {
    number: '05',
    title: 'Overall Personality Development',
    description:
      'Helping students build confidence, communication skills, and balanced personal growth.',
  },
];

export const homeHeroData = {
  eyebrow: 'Orangi Town, Karachi · Established 2017',
  heading: 'NGL School System',
  lead: 'An English-medium school in Karachi offering structured education from Montessori to Matric under the Board of Secondary Education Karachi (BSEK).',
  facts: [
    { label: 'Established', value: '2017' },
    { label: 'Education', value: 'Montessori to Matric' },
    { label: 'Medium', value: 'English' },
    { label: 'Board', value: 'BSEK Karachi' },
  ],
};

export const homeIntroData = {
  eyebrow: 'About the School',
  heading: 'Structured Schooling in Karachi Since 2017',
  paragraphs: [
    'Established in 2017 in Orangi Town, Karachi, NGL School System offers English-medium education from Montessori to Matric. Students progress step by step from Playgroup and Montessori classes through Primary, Middle, and Secondary schooling.',
    'Under the leadership of Principal Mehreen Shakeel, the school combines academic preparation for the Board of Secondary Education Karachi (BSEK) with Qanoon-e-Shariyat classes, emphasizing character building, moral values, and overall personality development.',
  ],
};

export const principalMessageData = {
  eyebrow: 'School Leadership',
  heading: 'A Message from the Principal',
  name: 'Mehreen Shakeel',
  designation: 'Principal, NGL School System',
  paragraphs: [
    'At NGL School System, we believe that education is not limited to academic achievement; it is about nurturing confident, responsible, and morally grounded individuals. Since our establishment in 2017, our commitment has been to provide quality education while promoting character building, Islamic and moral values, and modern learning.',
    'We strive to create a supportive learning environment where every student is encouraged to discover their potential, develop their abilities, and grow into responsible members of society. Our goal is to support the overall personality development of every child through knowledge, discipline, and positive values.',
    'We look forward to working together with parents to build a bright and promising future for our students.',
  ],
};

export const homePillarsData = {
  eyebrow: 'Academic Character',
  heading: 'English-Medium Standards Grounded in Moral Values',
  items: [
    {
      title: 'English-Medium Education',
      description:
        'English serves as the medium of instruction across all levels, helping students develop clear comprehension, writing, and academic fluency from early childhood onward.',
    },
    {
      title: 'BSEK Matriculation — Science & Computer Science',
      description:
        'Secondary students prepare for board examinations conducted by the Board of Secondary Education Karachi (BSEK), with choices in the Science and Computer Science groups.',
    },
    {
      title: 'Qanoon-e-Shariyat Classes',
      description:
        'Dedicated Islamic education classes are part of student learning, strengthening understanding of Islamic principles, respect, and daily moral conduct.',
    },
  ],
};

export const aboutPhilosophyItems = [
  {
    eyebrow: 'Educational Philosophy',
    title: 'Clear Foundations & Modern Learning',
    body: 'Education at NGL School System is organized to build steadily from one grade to the next. From Playgroup through Matric, teachers focus on clear concepts, regular classwork, and English-medium comprehension so students are prepared both for BSEK board examinations and for continued learning beyond school.',
  },
  {
    eyebrow: 'Islamic Education',
    title: 'Islamic and Moral Values',
    body: 'Academic progress has lasting value when paired with sound character. Through Qanoon-e-Shariyat classes and daily guidance, students learn Islamic teachings, respect for parents and teachers, honesty, and considerate behavior within the school and wider community.',
  },
  {
    eyebrow: 'Student Growth',
    title: 'Overall Personality Development',
    body: 'Classroom instruction is complemented by student participation in school assemblies, presentations, and annual ceremonies. These opportunities encourage self-confidence, clear speaking, teamwork, and disciplined personal habits across all age groups.',
  },
];

export const learningOfferings = [
  {
    id: 'english-medium',
    icon: 'BookOpen',
    category: 'Medium of Instruction',
    title: 'English Medium Education',
    description:
      'Learning through English from Montessori to Matric, building steady comprehension, clear written expression, and academic fluency across every grade.',
    featured: true,
  },
  {
    id: 'montessori-education',
    icon: 'Layers',
    category: 'Early Childhood',
    title: 'Montessori Education',
    description:
      'Early childhood learning through four progressive stages: Playgroup, Montessori Reception, Montessori 1, and Montessori Advance.',
  },
  {
    id: 'science-education',
    icon: 'Atom',
    category: 'Matriculation Group · BSEK',
    title: 'Science Education',
    description:
      'Structured Science group education at the Matric level under the Board of Secondary Education Karachi (BSEK), building clear conceptual foundations.',
  },
  {
    id: 'computer-science',
    icon: 'Cpu',
    category: 'Matriculation Group · BSEK',
    title: 'Computer Science Education',
    description:
      'Computer Science group education at the Matric level under BSEK Karachi, introducing students to foundational computing principles and analytical thinking.',
  },
  {
    id: 'islamic-education',
    icon: 'BookMarked',
    category: 'Religious & Ethical Studies',
    title: 'Islamic Education',
    description:
      'Dedicated Qanoon-e-Shariyat classes designed to encourage sound Islamic knowledge, ethical awareness, and respectful daily conduct.',
  },
  {
    id: 'character-building',
    icon: 'ShieldCheck',
    category: 'Personal Growth',
    title: 'Character Building',
    description:
      'Consistent emphasis on personal discipline, honesty, moral values, self-confidence, and balanced personality development throughout school life.',
  },
  {
    id: 'modern-learning',
    icon: 'Lightbulb',
    category: 'Teaching Approach',
    title: 'Modern Learning',
    description:
      'Encouraging practical knowledge, core academic skills, and an engaging, well-organized learning experience that prepares students for future study.',
  },
];

export const newsPlaceholderSlots = [
  {
    id: 'notice-1',
    category: 'School Notice',
    title: 'Official School Announcements & Circulars',
    summary:
      'Verified academic schedules, parent circulars, and school notices issued by NGL School System are published here.',
  },
  {
    id: 'notice-2',
    category: 'Campus Events',
    title: 'Annual Functions & Student Activities',
    summary:
      'Updates on upcoming student ceremonies, assemblies, and school activities will be shared here as announced by the school office.',
  },
];
