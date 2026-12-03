/**
 * Centralized Media & Logo Registry — NGL School System
 *
 * Official school photography and the official school logo should be placed
 * inside `src/assets/images/` and imported here. While an asset `src` is `null`,
 * components render a clean, replaceable placeholder frame rather than showing
 * stock or AI-generated photographs as real NGL School System images.
 */

export const siteAssets = {
  schoolLogo: {
    src: null,
    alt: 'NGL School System official logo',
  },
  heroCampus: {
    src: null,
    alt: 'NGL School System campus exterior photograph',
    label: 'Official Campus Photograph',
    note: 'Add verified campus photo in src/assets/images/ and link via src/assets/index.js',
  },
  academicsFeature: {
    src: null,
    alt: 'Classroom learning environment at NGL School System',
    label: 'Classroom & Learning Environment',
    note: 'Replaceable with verified NGL School System classroom photography',
  },
  aboutCampus: {
    src: null,
    alt: 'NGL School System Karachi campus',
    label: 'NGL School System — Karachi Campus',
    note: 'Replaceable with verified school campus photography',
  },
  principalPortrait: {
    src: null,
    alt: 'Portrait of the Principal of NGL School System',
    label: 'Principal Photograph',
    note: 'Replaceable with official portrait when available',
  },
  gallery: [
    {
      id: 'gallery-campus',
      src: null,
      category: 'Campus',
      title: 'School Building & Courtyard',
      note: 'Placeholder for official campus photograph',
    },
    {
      id: 'gallery-montessori',
      src: null,
      category: 'Montessori',
      title: 'Montessori Learning Room',
      note: 'Placeholder for official Montessori section photograph',
    },
    {
      id: 'gallery-classroom',
      src: null,
      category: 'Academics',
      title: 'Classroom Instruction',
      note: 'Placeholder for official classroom photograph',
    },
    {
      id: 'gallery-science',
      src: null,
      category: 'Secondary',
      title: 'Science & Computer Studies',
      note: 'Placeholder for official academic activity photograph',
    },
    {
      id: 'gallery-islamic',
      src: null,
      category: 'Islamic Education',
      title: 'Qanoon-e-Shariyat & Character Learning',
      note: 'Placeholder for official student learning photograph',
    },
    {
      id: 'gallery-events',
      src: null,
      category: 'School Life',
      title: 'Student Activities & Gatherings',
      note: 'Placeholder for official school event photograph',
    },
  ],
};
