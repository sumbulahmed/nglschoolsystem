/**
 * Centralized Media & Logo Registry — NGL School System
 *
 * Official school logo is imported directly from `assets/images/logo.jpg`.
 * The school campus building exterior was professionally regenerated from the
 * real building reference (`assets/images/49824.jpg`) while preserving its true
 * structure and signage. All other school photographs were enhanced and cropped
 * from verified originals in `assets/images/` without altering any faces or identities.
 * Sections without a verified photograph remain `null` so clean placeholders render.
 */

import officialLogo from '../../assets/images/logo.jpg';
import schoolBuildingCampus from './images/school-building-campus.jpg';
import campusStudentsGroup from './images/campus-students-group.jpg';
import montessoriStagePerformance from './images/montessori-stage-performance.jpg';
import primaryStudentsUniform from './images/primary-students-uniform.jpg';
import secondaryStudentsUniform from './images/secondary-students-uniform.jpg';
import annualCertificateCeremony from './images/annual-certificate-ceremony.jpg';
import facultyGuestVisit from './images/faculty-guest-visit.jpg';
import principalPortraitImg from './images/principal-mehreen-shakeel.jpg';

export const siteAssets = {
  schoolLogo: {
    src: officialLogo,
    alt: 'NGL School System official logo',
  },
  heroCampus: {
    src: schoolBuildingCampus,
    alt: 'Exterior view of the NGL School System campus building in Orangi Town, Karachi',
    label: 'NGL School System Campus — Orangi Town, Karachi',
    objectPosition: 'object-center',
  },
  aboutCampus: {
    src: schoolBuildingCampus,
    alt: 'NGL School System school building facade displaying Montessori to Matric signage in Karachi',
    label: 'NGL School System Campus Building — Sector 12-L, Orangi Town, Karachi',
    objectPosition: 'object-center',
  },
  academicsFeature: {
    src: secondaryStudentsUniform,
    alt: 'Secondary section students of NGL School System in school uniform',
    label: 'Secondary Section Students — NGL School System',
    objectPosition: 'object-top',
  },
  academicsMontessori: {
    src: montessoriStagePerformance,
    alt: 'Young Montessori learners performing on stage in front of the NGL School System banner',
    label: 'Montessori and early years students participating in a school stage activity',
    objectPosition: 'object-center',
  },
  academicsPrimary: {
    src: primaryStudentsUniform,
    alt: 'Primary students of NGL School System dressed in navy blue and checkered school uniforms',
    label: 'Primary section students in uniform at NGL School System',
    objectPosition: 'object-center',
  },
  principalPortrait: {
    src: principalPortraitImg,
    alt: 'Mehreen Shakeel, Principal of NGL School System',
    label: 'Mehreen Shakeel — Principal, NGL School System',
    objectPosition: 'object-top',
  },
  gallery: [
    {
      id: 'gallery-campus-building',
      src: schoolBuildingCampus,
      category: 'Campus',
      title: 'NGL School System Campus Building',
      alt: 'Exterior view of the NGL School System campus building in Orangi Town, Karachi',
      objectPosition: 'object-center',
    },
    {
      id: 'gallery-campus-group',
      src: campusStudentsGroup,
      category: 'Campus',
      title: 'Students & Faculty Outside Campus',
      alt: 'NGL School System students and teachers standing outside the campus entrance beneath the S.S.C. Part-II results banner',
      objectPosition: 'object-top',
    },
    {
      id: 'gallery-montessori-stage',
      src: montessoriStagePerformance,
      category: 'Montessori',
      title: 'Early Years Stage Presentation',
      alt: 'Young Montessori students presenting on stage with sun and moon props in front of the NGL School System banner',
      objectPosition: 'object-center',
    },
    {
      id: 'gallery-secondary-students',
      src: secondaryStudentsUniform,
      category: 'Students',
      title: 'Secondary Section Students',
      alt: 'Secondary Matric students of NGL School System in navy checkered uniforms',
      objectPosition: 'object-top',
    },
    {
      id: 'gallery-certificate-ceremony',
      src: annualCertificateCeremony,
      category: 'School Events',
      title: 'Annual Certificate Distribution Ceremony',
      alt: 'Students receiving NGL School System certificates of participation on stage with teachers',
      objectPosition: 'object-top',
    },
    {
      id: 'gallery-faculty-visit',
      src: facultyGuestVisit,
      category: 'School Events',
      title: 'Faculty & Guest Visit',
      alt: 'NGL School System teachers and visiting guest in a classroom',
      objectPosition: 'object-top',
    },
    {
      id: 'gallery-primary-students',
      src: primaryStudentsUniform,
      category: 'Students',
      title: 'Primary Section Students',
      alt: 'Eight Primary students of NGL School System lined up in navy checkered school uniforms',
      objectPosition: 'object-center',
      wide: true,
    },
  ],
};
