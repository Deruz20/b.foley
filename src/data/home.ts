export interface VentureCard {
  title: string;
  image: string;
  href: string;
}

export interface StatItem {
  value: number;
  symbol: string;
  text: string;
}

export interface StatTab {
  key: 'Academics' | 'Athletics' | 'Extracurricular';
  label: string;
  tabClass: string;
  btnClass: string;
  stats: StatItem[];
}

export interface PerspectiveTopic {
  label: string;
  videoUrl: string;
  summary: string;
}

export interface StudentPerspective {
  id: string;
  title: string;
  subtitle: string;
  gif: string;
  poster: string;
  mainVideo: string;
  topics: PerspectiveTopic[];
}

export interface StudentTestimonial {
  image: string;
  quote: string;
  author: string;
}

export interface CalendarEventRow {
  dayHeading: string;
  dateLabel: string;
  items: { time: string; title: string }[];
}

export const HERO_DATA = {
  eyebrow: 'Ready to start your next',
  highlight: 'Adventure?',
  poster: '/images/home_placeholder.png',
  videoSrc: '/videos/HomeVid2026.webm',
  fullVideoFallback: '/videos/HomeVid2026.webm',
  fullVideoLabel: 'Play Full Video',
};

export const VENTURE_DATA = {
  heading: 'Where will you venture to?',
  cards: [
    {
      title: 'Academics',
      image: '/images/Academics.png',
      href: '/Academics-departments',
    },
    {
      title: 'Athletics',
      image: '/images/Athletics.png',
      href: '/Athletics',
    },
    {
      title: 'Extracurricular',
      image: '/images/Extracurricular.png',
      href: '/Extracurricular-Activities',
    },
  ] as VentureCard[],
};

export const WELCOME_DATA = {
  image: '/images/home/9fddc407ceb11c26f2a043d998d51b9e.png',
  eyebrow: 'Welcome to',
  title: 'Bishop Foley Catholic High School',
  body:
    'We are pleased you are considering our school as your child’s home for the next four years. Bishop Foley Catholic is a four-year co-educational, college preparatory high school within the Archdiocese of Detroit, located in the Metro-Detroit suburb of Madison Heights. Because of our central location, BFC students come from over 60 different schools — both private and public.',
  primaryCta: { label: 'About Us', href: '/about-bfc' },
  secondaryCta: { label: 'Apply to BFC', href: '/admissions-portal' },
};

export const STATS_DATA = {
  prompt: 'Select a tab',
  heading: 'Stats that set us apart',
  tabs: [
    {
      key: 'Academics',
      label: 'Academics',
      tabClass: 'tabAcademics',
      btnClass: 'tabBtnAcademics',
      stats: [
        {
          value: 99,
          symbol: '%',
          text: '99% of Foley graduates go on to attend college, at nearly 150 institutions.',
        },
        {
          value: 17,
          symbol: ': 1',
          text: 'The average student-to-teacher ratio is 17:1 with an average class size of 18.',
        },
        {
          value: 110,
          symbol: '+',
          text: 'Over 110 unique courses — plus 12 Advanced Placement and 8 Honors courses.',
        },
      ],
    },
    {
      key: 'Athletics',
      label: 'Athletics',
      tabClass: 'tabAthletics',
      btnClass: 'tabBtnAthletics',
      stats: [
        {
          value: 21,
          symbol: '',
          text: 'BFC offers 21 athletic teams, including 6 co-op programs to include sports like skiing and girls ice hockey.',
        },
        {
          value: 12,
          symbol: '',
          text: 'BFC is home to many 12-season athletes who excel in balancing academics and athletics, preparing them for collegiate level play.',
        },
        {
          value: 27,
          symbol: '+',
          text: 'Bishop Foley Catholic athletes have obtained over 27 MHSAA District Championships since 2013, including 3 State Championships!',
        },
      ],
    },
    {
      key: 'Extracurricular',
      label: 'Extracurricular',
      tabClass: 'tabExtracurricular',
      btnClass: 'tabBtnExtracurricular',
      stats: [
        {
          value: 90,
          symbol: '%',
          text: 'Over 90% of our students are involved in at least one extracurricular activity or club.',
        },
        {
          value: 18,
          symbol: '',
          text: 'Students have the opportunity to join 18 clubs, ranging from robotics to arts, and culinary to medical science.',
        },
        {
          value: 6000,
          symbol: '+',
          text: 'BFC students dedicate 6,000+ hours of service to our community, with added opportunities through Key Club and the National Honor Society.',
        },
      ],
    },
  ] as StatTab[],
};

export const EXPERIENCE_CTA = {
  heading: 'Experience',
  subHeading: 'Bishop Foley Catholic',
  primaryCta: { label: 'Plan a Visit', href: '/Visit-BFC' },
  secondaryCta: { label: 'Virtual Tour', href: 'https://tour.bishopfoley.org/', target: '_blank' as const },
};

export const PERSPECTIVES_DATA = {
  heading: 'Student Perspectives',
  subHeading: 'Learn more about our Venture Community by selecting the videos below!',
  items: [
    {
      id: 'charlie',
      title: 'Ask Charlie',
      subtitle: 'Class of 2025',
      gif: '/images/home/Charlie_Burks_1433.gif',
      poster: '/images/home/Charlie_Burks-0001.png',
      mainVideo: '/videos/CB_Choose.mp4',
      topics: [
        { label: 'Why Foley', videoUrl: '/videos/CB_Choose.mp4', summary: 'Charlie shares why he chose Bishop Foley Catholic High School for high school.' },
        { label: 'Foley Family Means...', videoUrl: '/videos/CB_Choose.mp4', summary: 'What the welcoming BFC community and friendships mean to Charlie.' },
        { label: 'Foley Prepares me For...', videoUrl: '/videos/CB_Choose.mp4', summary: 'How teachers, AP classes, and activities prepare Charlie for college.' },
        { label: 'Favorite BFC Programs', videoUrl: '/videos/CB_Choose.mp4', summary: 'Favorite classes, clubs, and student programs at BFC.' },
        { label: 'Favorite Memory', videoUrl: '/videos/CB_Choose.mp4', summary: 'Memorable school traditions, spirit events, and Venture pride.' },
        { label: 'My Advice', videoUrl: '/videos/CB_Choose.mp4', summary: 'Advice for incoming freshmen joining Bishop Foley Catholic.' },
      ],
    },
    {
      id: 'olivia',
      title: 'Ask Olivia',
      subtitle: 'Class of 2023',
      gif: '/images/home/Olivia_Clark_1369.gif',
      poster: '/images/home/Olivia_Clark-0001.png',
      mainVideo: '/videos/OC_Choose.mp4',
      topics: [
        { label: 'Why Foley', videoUrl: '/videos/OC_Choose.mp4', summary: 'Olivia reflects on shadowing BFC and immediately feeling at home.' },
        { label: 'Foley Family Means...', videoUrl: '/videos/OC_Choose.mp4', summary: 'How the Foley Family supports students academically and spiritually.' },
        { label: 'Foley Prepares me For...', videoUrl: '/videos/OC_Choose.mp4', summary: 'College readiness, leadership, and faith formation at BFC.' },
        { label: 'Favorite BFC Programs', videoUrl: '/videos/OC_Choose.mp4', summary: 'Extracurricular clubs, athletics, and student leadership.' },
        { label: 'Favorite Memory', videoUrl: '/videos/OC_Choose.mp4', summary: 'Highlighting Retreats, VentureNation, and student events.' },
        { label: 'My Advice', videoUrl: '/videos/OC_Choose.mp4', summary: 'Encouraging new students to get involved from day one.' },
      ],
    },
    {
      id: 'brian',
      title: 'Ask Brian',
      subtitle: 'Coach, Teacher, Parent',
      gif: '/images/home/Barnes_986.gif',
      poster: '/images/home/bb.jpeg',
      mainVideo: '/videos/BB_Choose.mp4',
      topics: [
        { label: 'Why Foley', videoUrl: '/videos/BB_Choose.mp4', summary: 'Brian shares why Bishop Foley is home as an educator, coach, and parent.' },
        { label: 'Foley Family Means...', videoUrl: '/videos/BB_Choose.mp4', summary: 'The intergenerational bond connecting students, families, and alumni.' },
        { label: 'Foley Prepares me For...', videoUrl: '/videos/BB_Choose.mp4', summary: 'Developing well-rounded student-athletes and servant leaders.' },
        { label: 'Favorite BFC Programs', videoUrl: '/videos/BB_Choose.mp4', summary: 'Academic rigor paired with 21 Venture athletic programs.' },
        { label: 'Favorite Memory', videoUrl: '/videos/BB_Choose.mp4', summary: 'Milestones on the field, in the classroom, and across BFC.' },
        { label: 'My Advice', videoUrl: '/videos/BB_Choose.mp4', summary: 'Advice for prospective parents visiting the Madison Heights campus.' },
      ],
    },
  ] as StudentPerspective[],
};

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    image: '/images/cache/a946c6347da00090be73508cf79b5725.jpg',
    quote:
      "When I first shadowed BFC, I enjoyed the feel of the school … They had all the clubs and activities I wanted. Since attending Foley, I've made many friends and have done activities I didn't think I would do.",
    author: "- Maddy Kubacki, Class of '24",
  },
  {
    image: '/images/cache/68731c2374714249ba54471696a1188c.jpg',
    quote:
      'I love attending Bishop Foley because of the family-like environment. The teacher to student ratio is low, so you can build a strong relationship with the teachers and other staff.',
    author: "- Michael Drozdowicz, Class of '24",
  },
  {
    image: '/images/cache/a0e2f72299f8edb04095455c5d677fd2.jpg',
    quote:
      'Bishop Foley gives each student the opportunity to thrive in and out of the classrooms. Both the staff and students are very goal oriented and are driven to aspire to greatness all while being authentically Catholic. The curriculum is challenging and the teachers know just how to help students due to the smaller class sizes.',
    author: "- Violet Potempski, Class of '23",
  },
  {
    image: '/images/cache/e0a7ca12f05dbe74a9de07b1e0d9b912.jpg',
    quote:
      'At Foley I can find support from my teachers, counselors or anyone in administration. I feel comfortable asking teachers for help or advice when I need it. Foley has really set me up for an excellent future and has helped me prepare for my future.',
    author: "- Gabriella Irvin, Class of '23",
  },
  {
    image: '/images/cache/247cdf16e70c584f2434156a89613352.jpg',
    quote:
      "I enjoy attending Bishop Foley because of many reasons, the most important being the faith environment and the amazing friends I've made. The school puts a huge emphasis on both areas of life, while also providing academically rigorous courses and brilliant teachers to convey the information, making it the best high school for anyone interested.",
    author: "- Eleanor Takach, Class of '24",
  },
  {
    image: '/images/cache/4887079e6c9f4a42f5509c7b57b14f57.jpg',
    quote:
      '“Bishop Foley is a school that supports you not as a student, but as a person. They put in their time and work for you and the school is filled with welcoming students. It is a warm environment, and any student would feel welcome walking through the doors for the first time.”',
    author: "- Rosalyn Lass, Class of '26",
  },
];

export const SCHOOL_CALENDAR_EVENTS: CalendarEventRow[] = [
  {
    dayHeading: 'Tuesday',
    dateLabel: 'September 1, 2026',
    items: [
      { time: 'All Day', title: 'Mass - Perfect Uniform Day (Modified)' },
      { time: '10:30pm - 12:00am', title: 'Auditions - Fall Plays' },
    ],
  },
  {
    dayHeading: 'Wednesday',
    dateLabel: 'September 2, 2026',
    items: [
      { time: '12:00am - 12:30am', title: 'Auditions - Fall Plays' },
      { time: 'All Day', title: 'Mass - Perfect Uniform Day' },
      { time: '2:30pm - 2:50pm', title: 'NHS Meeting' },
      { time: '10:30pm - 11:30pm', title: 'Dance Co.' },
    ],
  },
  {
    dayHeading: 'Thursday',
    dateLabel: 'September 3, 2026',
    items: [{ time: '10:30pm - 11:30pm', title: 'All Cast and Crew both Fall Plays' }],
  },
  {
    dayHeading: 'Friday',
    dateLabel: 'September 4, 2026',
    items: [{ time: 'All Day', title: 'BFC CLOSED - Labor Day Weekend' }],
  },
];

export const ATHLETICS_CALENDAR_EVENTS: CalendarEventRow[] = [
  {
    dayHeading: 'Wednesday',
    dateLabel: 'September 2, 2026',
    items: [
      { time: '12:00am - 1:00am', title: 'JVB Volleyball @ Lutheran NW - 5pm start' },
      { time: '1:00am - 2:00am', title: 'Girls Swim Meet @ Troy Athens - 6pm start' },
    ],
  },
  {
    dayHeading: 'Thursday',
    dateLabel: 'September 3, 2026',
    items: [
      { time: '12:00am - 2:00am', title: 'JVA & Varsity Volleyball @ Cabrini 5 & 6:30pm start' },
      { time: '12:00am - 2:00am', title: 'JVB Volleyball Quad @ Seaholm - 5pm start' },
    ],
  },
  {
    dayHeading: 'Friday',
    dateLabel: 'September 4, 2026',
    items: [
      { time: '12:00am - 1:00am', title: 'JVA & JVB Volleyball - Home vs Royal Oak - 5pm start' },
      { time: '12:30am - 2:30am', title: 'Boys Soccer - Home vs Cardinal Mooney - 5:30pm start' },
      { time: '2:00am - 4:00am', title: 'Football - Home vs Sacred Heart - 7pm start' },
      { time: '4:00pm - 5:00pm', title: 'Cross Country Meet @ Oakland University - 9am start' },
    ],
  },
];

export const SUBFOOTER_DATA = {
  headingLine1: 'Your future is bright',
  headingLine2: 'with Bishop Foley Catholic',
  primaryCta: { label: 'Apply Now', href: '/admissions-portal' },
  secondaryCta: { label: 'Plan a Visit', href: '/Visit-BFC' },
  tertiaryCta: { label: 'EXPLORE ACADEMICS', href: '/Academics-departments' },
};
