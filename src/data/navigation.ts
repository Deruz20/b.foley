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
  { label: 'Daily Announcements', href: '/Daily-Announcements' },
  { label: 'Lunch Menu', href: '/Menu' },
  { label: 'Parent Portal', href: '/Parent-Portal' },
  { label: 'SignUp Genius', href: 'https://www.signupgenius.com/', target: '_blank' },
  { label: 'Attendance', href: '/Attendance' },
  { label: 'Student & Parent Handbook', href: '/Student-Parent-Handbook' },
  { label: 'School Year Calendar', href: '/School-Year-Calendar' },
  { label: 'Emergency Preparedness', href: '/Emergency-Preparedness' },
  { label: 'Counseling', href: '/Counseling' },
  { label: 'Media Center', href: '/Media-Center' },
  { label: 'Parents Club', href: '/ParentsClub' },
  { label: 'Grandparents Club', href: '/Grandparents-Club' },
  { label: 'Graduation Requirements', href: '/Graduation-Requirements' },
  { label: 'Athletic Forms', href: '/Athletic-Forms' },
  { label: 'All School Raffle', href: '/All-School-Raffle' },
];

export const UTILITY_LEFT_LINKS: NavLink[] = [
  { label: 'Home', href: '/', iconClass: 'fa fa-home' },
  {
    label: 'FACTS Login',
    href: 'https://sis.factsmgt.com/family-portal?districtCode=bfchs-mi',
    target: '_blank',
    iconClass: 'fas fa-globe',
  },
  { label: 'Calendar', href: '/Calendar', iconClass: 'fas fa-calendar' },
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
      { label: 'The Foley Family', href: '/The-Foley-Family' },
      { label: 'BFC Calendar', href: '/Calendar' },
      { label: 'Mission & Belief', href: '/Mission-Belief' },
      { label: 'Community Events', href: '/Fundraising-and-Events' },
      { label: 'Board of Directors', href: '/Board-of-Directors' },
      { label: 'News', href: '/news' },
      { label: 'Staff Directory', href: '/Staff-directory' },
      { label: 'Visual Guidelines', href: '/Visual-Guidelines' },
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
      { label: 'Why BFC', href: '/Why-BFC' },
      { label: 'Visit BFC', href: '/Visit-BFC' },
      { label: 'Future Ventures', href: '/Future-Ventures' },
      { label: 'Affording BFC', href: '/Affording-BFC' },
      { label: 'International Students', href: '/International-students' },
      { label: 'Transfer Students', href: '/Transfer-Students' },
      { label: 'HSPT', href: '/HSPT' },
      { label: 'Events & Documents', href: '/Events-Documents' },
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
      { label: 'Academic Departments', href: '/Academics-departments' },
      { label: 'Graduation and Grading', href: '/Graduation-and-Grading' },
      { label: 'Course Catalog', href: 'https://catalog.bishopfoley.org/', target: '_blank' },
      { label: 'Technology', href: '/Technology' },
      { label: 'Counseling', href: '/Counseling' },
      { label: 'Media Center', href: '/The-BFC-Media-Center' },
      { label: 'PASS', href: '/PASS' },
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
      { label: 'Extracurricular Activities', href: '/Extracurricular-Activities' },
      { label: 'Student & Parent Handbook', href: '/Student-Parent-Handbook' },
      { label: 'Honor Code', href: '/Honor-Code' },
      { label: 'Performing & Visual Arts', href: '/Performing-Visual-Arts' },
      { label: 'VentureNation', href: '/VentureNation' },
      { label: 'Spirit Shop', href: '/Spirit-Shop' },
      { label: 'Photo Albums', href: '/Photo-Albums' },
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
      { label: 'Venture Athletics', href: '/Athletics' },
      { label: 'BFC Athletics - Big Teams', href: 'https://www.bfcathletics.com/', target: '_blank' },
      { label: 'Athletics Calendar', href: '/Athletics-Calendar' },
      { label: 'Alumni Athletes', href: '/Alumni-Athletes' },
      { label: 'Facility Rentals', href: '/Facility-Rentals' },
      { label: 'Spirit Wear', href: '/Spirit-Wear' },
      { label: 'Championships and Honors', href: '/Championships-and-Honors' },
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
      { label: 'Foley Faith', href: '/Foley-Faith' },
      { label: 'Christian Service', href: '/Christian-Service' },
      { label: 'Prayer and Event Opportunities', href: '/Prayer-and-Event-Opportunities' },
      { label: 'Catholic Corner Monthly', href: '/Catholic-Corner' },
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
      { label: 'Alumni Actions', href: '/Alumni' },
      { label: 'Alumni Board', href: '/Alumni-Board' },
      { label: 'Alumni Spotlights', href: '/Alumni-Spotlights' },
      { label: 'Reunion and Events', href: '/Reunion-and-Events' },
      { label: 'Alumni Podcast', href: '/Alumni-Podcast' },
      { label: 'Voice of the Ventures', href: '/Voice-of-the-Ventures' },
    ],
  },
];

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: 'About BFC', href: '/About-BFC' },
  { label: 'Admissions', href: '/Future-Ventures' },
  { label: 'Academics & Arts', href: '/Academics-departments' },
  { label: 'Athletics', href: '/Athletics' },
  { label: 'Faith', href: '/Foley-Faith' },
  { label: 'Alumni', href: '/Alumni-actions' },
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
