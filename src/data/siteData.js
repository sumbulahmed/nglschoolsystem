/**
 * Confirmed institutional details and site-wide navigation for NGL School System.
 *
 * Strictly limited to verified information:
 * - School Name: NGL School System
 * - Established: 2017
 * - Location: Karachi, Pakistan
 * - Education Level: Playgroup to Matric
 * - Medium of Instruction: English
 * - Board: Board of Secondary Education Karachi (BSEK)
 * - Matric Groups: Science and Computer Science
 * - Official Tagline: None
 * - Islamic Education: Qanoon-e-Shariyat classes
 */

export const siteConfig = {
  schoolName: 'NGL School System',
  shortMark: 'NGL',
  established: '2017',
  location: 'Karachi, Pakistan',
  educationLevel: 'Playgroup to Matric',
  medium: 'English',
  board: 'Board of Secondary Education Karachi (BSEK)',
  boardShort: 'BSEK Karachi',
  matricGroups: ['Science', 'Computer Science'],
  islamicEducation: 'Qanoon-e-Shariyat classes',
  metaDescription:
    'NGL School System, established in 2017 in Karachi, Pakistan. English-medium education from Playgroup to Matric, affiliated with BSEK Karachi.',
};

export const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'News & Events', to: '/news-events' },
];

export const contactDetails = {
  city: 'Karachi, Pakistan',
  address: 'Campus address to be updated',
  phone: 'Official telephone number to be updated',
  email: 'Official email address to be updated',
  officeHours: 'School office hours to be updated',
};

export const admissionsContent = {
  heading: 'Admissions at NGL School System',
  message: 'For admission inquiries and further details, please contact us directly.',
  ctaLabel: 'Contact Us for Further Details',
  ctaTo: '/contact',
};
