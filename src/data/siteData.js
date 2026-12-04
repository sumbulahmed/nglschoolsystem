/**
 * Confirmed institutional details and site-wide navigation for NGL School System.
 *
 * Verified school information:
 * - School Name: NGL School System
 * - Established: 2017
 * - Principal: Mehreen Qadeer
 * - Address: C-17, Sector 12-L, Orangi Town, Karachi, Pakistan
 * - Contact Number: +92 335 2308732
 * - Emails: info@nglschoolsystem.online, nglschoolsystem@gmail.com
 * - Education: Montessori to Matric
 * - Education Board: Board of Secondary Education Karachi (BSEK)
 * - Medium of Instruction: English
 * - Matric Groups: Science and Computer Science
 * - Islamic Education: Qanoon-e-Shariyat classes
 * - Official Tagline: None
 */

export const siteConfig = {
  schoolName: 'NGL School System',
  shortMark: 'NGL',
  established: '2017',
  principal: 'Mehreen Qadeer',
  location: 'Karachi, Pakistan',
  area: 'Orangi Town, Karachi',
  educationLevel: 'Montessori to Matric',
  medium: 'English',
  board: 'Board of Secondary Education Karachi (BSEK)',
  boardShort: 'BSEK Karachi',
  matricGroups: ['Science', 'Computer Science'],
  islamicEducation: 'Qanoon-e-Shariyat classes',
  metaDescription:
    'NGL School System, established in 2017 in Orangi Town, Karachi, Pakistan. English-medium education from Montessori to Matric, affiliated with the Board of Secondary Education Karachi (BSEK).',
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

const fullAddress = 'C-17, Sector 12-L, Orangi Town, Karachi, Pakistan';
const encodedAddress = encodeURIComponent(fullAddress);

export const contactDetails = {
  city: 'Karachi, Pakistan',
  address: fullAddress,
  phoneDisplay: '+92 335 2308732',
  phoneHref: 'tel:+923352308732',
  email: 'info@nglschoolsystem.online',
  emailHref: 'mailto:info@nglschoolsystem.online',
  emails: [
    {
      address: 'info@nglschoolsystem.online',
      href: 'mailto:info@nglschoolsystem.online',
    },
    {
      address: 'nglschoolsystem@gmail.com',
      href: 'mailto:nglschoolsystem@gmail.com',
    },
  ],
  mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${encodedAddress}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
};

export const socialLinks = [
  {
    id: 'facebook',
    name: 'Facebook',
    label: 'NGL School System on Facebook',
    href: 'https://www.facebook.com/p/NGLSchoolSystem-100069503766105/',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    label: 'NGL School System on Instagram',
    href: 'https://www.instagram.com/nglschoolsystem?lqvp=MXMzMnFzYnExbXF3YQ%3D%3D',
  },
];

export const admissionsContent = {
  heading: 'Admissions at NGL School System',
  message: 'For admission-related information, please contact the school directly.',
  ctaLabel: 'Contact Us',
  ctaTo: '/contact',
};
