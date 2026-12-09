export interface NavLink {
  label: string;
  href: string;
  target?: '_self' | '_blank';
  iconClass?: string;
}

export interface MegaMenuPanel {
  id: 'mma' | 'mmb' | 'mmc' | 'mmd' | 'mme' | 'mmf' | 'mmh';
  triggerClass: 'mmaa' | 'mmbb' | 'mmcc' | 'mmdd' | 'mmee' | 'mmff' | 'mmhh';
  navLabel: string;
  mobileTitle: string;
  title: string;
  description: string;
  learnMoreHref: string;
  image: string;
  imageAlt: string;
  links: NavLink[];
}

export const SITE_INFO = {
  schoolName: 'Bishop Foley Catholic High School',
  shortName: 'BFC',
  tagline: 'Venture Forward',
  addressLine1: '32000 Campbell Rd',
  addressLine2: 'Madison Heights, MI 48071',
  phone: '(248) 585-1210',
  fax: '(248) 585-3667',
  logo: '/images/logo.svg',
  footerLogo: '/images/logoFooter.svg',
  nceaLogo: '/images/NCEA_logo2.png',
  missionShort:
    "Bishop Foley Catholic High School is a Christ-centered, co-educational Catholic community that accompanies students on their individual spiritual and academic journey to become servant leaders in an environment that fosters growth, opportunity, and success in preparation for college and beyond.",
  copyright: '© Copyright 2026 Bishop Foley Catholic High School. All Rights Reserved.',
};

export const CURRENT_FAMILIES_LINKS: NavLink[] = [
  { label: 'Daily Announcements', href: '/daily-announcements' },
  { label: 'Lunch Menu', href: '/menu' },
  { label: 'Parent Portal', href: '/parent-portal' },
  { label: 'SignUp Genius', href: 'https://www.signupgenius.com/', target: '_blank' },
  { label: 'Attendance', href: '/attendance' },
  { label: 'Student & Parent Handbook', href: '/student-parent-handbook' },
  { label: 'School Year Calendar', href: '/school-year-calendar' },
  { label: 'Emergency Preparedness', href: '/emergency-preparedness' },
  { label: 'Counseling', href: '/counseling' },
  { label: 'Media Center', href: '/media-center' },
  { label: 'Parents Club', href: '/parentsclub' },
  { label: 'Grandparents Club', href: '/grandparents-club' },
  { label: 'Graduation Requirements', href: '/graduation-requirements' },
  { label: 'Athletic Forms', href: '/athletic-forms' },
  { label: 'All School Raffle', href: '/all-school-raffle' },
];

export const UTILITY_LEFT_LINKS: NavLink[] = [
  { label: 'Home', href: '/', iconClass: 'fa fa-home' },
  {
    label: 'FACTS Login',
    href: 'https://sis.factsmgt.com/family-portal?districtCode=bfchs-mi',
    target: '_blank',
    iconClass: 'fas fa-globe',
  },
  { label: 'Calendar', href: '/calendar', iconClass: 'fas fa-calendar' },
];

export const UTILITY_RIGHT_LINKS: NavLink[] = [
  {
    label: 'Online Store',
    href: 'https://1stplacespiritwear.com/schools/MI/Madison+Heights/Bishop+Foley+Catholic+High+School',
    target: '_blank',
  },
  { label: 'Contact Us', href: '/contact-us' },
];

export const HEADER_CTAS = {
  apply: { label: 'Apply Now', href: '/admissions-portal' },
  support: { label: 'Events & Support Us', href: '/support' },
};

export const MEGA_MENUS: MegaMenuPanel[] = [
  {
    id: 'mma',
    triggerClass: 'mmaa',
    navLabel: 'About BFC',
    mobileTitle: 'About BFC',
    title: 'About BFC',
    description:
      "Bishop Foley Catholic's mission and ministry is to form young minds, get to know and love Christ, while at the same time receiving an excellent academic education. BFC is a warm and welcoming community that offers many opportunities for growth in academic excellence, friendships, teamwork, and faith. In turn, BFC benefits from the many talents and gifts our students bring to the community.",
    learnMoreHref: '/about-bfc',
    image: '/images/megamenu/AboutBFC_MenuNav247.jpg',
    imageAlt: 'About BFC',
    links: [
      { label: 'About BFC', href: '/about-bfc' },
      { label: 'The Foley Family', href: '/the-foley-family' },
      { label: 'BFC Calendar', href: '/calendar' },
      { label: 'Mission & Belief', href: '/mission-belief' },
      { label: 'Community Events', href: '/fundraising-and-events' },
      { label: 'Board of Directors', href: '/board-of-directors' },
      { label: 'News', href: '/news' },
      { label: 'Staff Directory', href: '/staff-directory' },
      { label: 'Visual Guidelines', href: '/visual-guidelines' },
    ],
  },
  {
    id: 'mmb',
    triggerClass: 'mmbb',
    navLabel: 'Admissions',
    mobileTitle: 'Admissions',
    title: 'Admissions',
    description:
      'Join the Foley Family! When you take part in on-campus tours, Venture for a Day experiences, and open houses, you will be able to discover what it means to be part of our extraordinary community and how we can assist you as you venture to become the very best version of yourself.',
    learnMoreHref: '/Why-BFC',
    image: '/images/megamenu/Admissions_MenuDisp247x247_v2.jpg',
    imageAlt: 'Admissions',
    links: [
      { label: 'Why BFC', href: '/why-bfc' },
      { label: 'Visit BFC', href: '/visit-bfc' },
      { label: 'Future Ventures', href: '/future-ventures' },
      { label: 'Affording BFC', href: '/affording-bfc' },
      { label: 'International Students', href: '/international-students' },
      { label: 'Transfer Students', href: '/transfer-students' },
      { label: 'HSPT', href: '/hspt' },
      { label: 'Events & Documents', href: '/events-documents' },
    ],
  },
  {
    id: 'mmc',
    triggerClass: 'mmcc',
    navLabel: 'Academics',
    mobileTitle: 'Academics & Arts',
    title: 'Academics',
    description:
      'Bishop Foley Catholic offers a college preparatory academic program with more than 100 courses and 20 AP and honors classes. In addition to the traditional required high school classes, Foley includes additional course offerings in STEM, performing/visual arts, foreign language, theology, and more.',
    learnMoreHref: '/Academics-departments',
    image: '/images/megamenu/Academics_SocialStudies_crop247x247.jpg',
    imageAlt: 'Academics',
    links: [
      { label: 'Academic Departments', href: '/academics-departments' },
      { label: 'Graduation and Grading', href: '/graduation-and-grading' },
      { label: 'Course Catalog', href: 'https://catalog.bishopfoley.org/', target: '_blank' },
      { label: 'Technology', href: '/technology' },
      { label: 'Counseling', href: '/counseling' },
      { label: 'Media Center', href: '/the-bfc-media-center' },
      { label: 'PASS', href: '/pass' },
      { label: '2026 Camps', href: '/camps' },
    ],
  },
  {
    id: 'mmd',
    triggerClass: 'mmdd',
    navLabel: 'Student Life',
    mobileTitle: 'Student Life',
    title: 'Student Life',
    description:
      'Ventures at Bishop Foley Catholic can explore a diverse mix of clubs and extracurricular activities that appeal to a variety of interests. Students can participate in clubs that explore music, performing arts, visual arts, community service, faith, science, technology, and much more.',
    learnMoreHref: '/Extracurricular-Activities',
    image: '/images/megamenu/Foley2019BeTheDifference0092_crop2.jpg',
    imageAlt: 'Student Life',
    links: [
      { label: 'Extracurricular Activities', href: '/extracurricular-activities' },
      { label: 'Student & Parent Handbook', href: '/student-parent-handbook' },
      { label: 'Honor Code', href: '/honor-code' },
      { label: 'Performing & Visual Arts', href: '/performing-visual-arts' },
      { label: 'VentureNation', href: '/venturenation' },
      { label: 'Spirit Shop', href: '/spirit-shop' },
      { label: 'Photo Albums', href: '/photo-albums' },
      { label: '2026 Camps', href: '/camps' },
    ],
  },
  {
    id: 'mme',
    triggerClass: 'mmee',
    navLabel: 'Athletics',
    mobileTitle: 'Athletics',
    title: 'Athletics',
    description:
      "Bishop Foley Catholic's mission and ministry is to form young minds, get to know and love Christ, while at the same time receiving an excellent academic education. BFC is a warm and welcoming community that offers many opportunities for growth in academic excellence, friendships, teamwork, and faith.",
    learnMoreHref: '/Athletics',
    image: '/images/megamenu/Athletics_AthleticNews_crop2.jpg',
    imageAlt: 'Athletics',
    links: [
      { label: 'Venture Athletics', href: '/athletics' },
      { label: 'BFC Athletics - Big Teams', href: 'https://www.bfcathletics.com/', target: '_blank' },
      { label: 'Athletics Calendar', href: '/athletics-calendar' },
      { label: 'Alumni Athletes', href: '/alumni-athletes' },
      { label: 'Facility Rentals', href: '/facility-rentals' },
      { label: 'Spirit Wear', href: '/spirit-wear' },
      { label: 'Championships and Honors', href: '/championships-and-honors' },
      { label: '2026 Camps', href: '/camps' },
    ],
  },
  {
    id: 'mmf',
    triggerClass: 'mmff',
    navLabel: 'Faith',
    mobileTitle: 'Faith',
    title: 'Faith',
    description:
      'Bishop Foley Catholic High school strives to be a Christ-centered school that encourages students and staff to live as missionary disciples. We accomplish this mission by rooting our day in countless opportunities to pray, serve and learn.',
    learnMoreHref: '/Foley-Faith',
    image: '/images/megamenu/megamenuabout.png',
    imageAlt: 'Faith',
    links: [
      { label: 'Foley Faith', href: '/foley-faith' },
      { label: 'Christian Service', href: '/christian-service' },
      { label: 'Prayer and Event Opportunities', href: '/prayer-and-event-opportunities' },
      { label: 'Catholic Corner Monthly', href: '/catholic-corner' },
    ],
  },
  {
    id: 'mmh',
    triggerClass: 'mmhh',
    navLabel: 'Alumni',
    mobileTitle: 'Alumni',
    title: 'Alumni',
    description:
      'Foley alumni, parents, faculty, staff and friends of our beloved school understand the value of a Bishop Foley Catholic education. We are ever grateful to those who support our Mission, which is to provide a Christ-centered environment that emphasizes academic excellence to develop the whole person in mind, body and spirit.',
    learnMoreHref: '/Alumni',
    image: '/images/megamenu/Alumni_crop2.jpg',
    imageAlt: 'Alumni',
    links: [
      { label: 'Alumni Actions', href: '/alumni' },
      { label: 'Alumni Board', href: '/alumni-board' },
      { label: 'Alumni Spotlights', href: '/alumni-spotlights' },
      { label: 'Reunion and Events', href: '/reunion-and-events' },
      { label: 'Alumni Podcast', href: '/alumni-podcast' },
      { label: 'Voice of the Ventures', href: '/voice-of-the-ventures' },
    ],
  },
];

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: 'About BFC', href: '/about-bfc' },
  { label: 'Admissions', href: '/future-ventures' },
  { label: 'Academics & Arts', href: '/academics-departments' },
  { label: 'Athletics', href: '/athletics' },
  { label: 'Faith', href: '/foley-faith' },
  { label: 'Alumni', href: '/alumni-actions' },
];

export const FOOTER_SOCIAL_LINKS = [
  { title: 'facebook', href: 'https://www.facebook.com/BishopFoleyCatholic/', icon: 'fab fa-facebook' },
  { title: 'twitter', href: 'https://twitter.com/BishopFoley', icon: 'fab fa-twitter' },
  {
    title: 'youtube',
    href: 'https://www.youtube.com/channel/UCuRnn8vD1O0ugDRlv8mldIA',
    icon: 'fab fa-youtube',
  },
];
