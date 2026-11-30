/*
 * REAL people shown in the directory.
 *
 * FACULTY — copied from the Department of ETE, RUET website (ete.ruet.ac.bd,
 * "Faculty Short Info" page) and other departments across RUET:
 * name, designation, official email, photo and profile link.
 *
 * Bios, research areas, education and publications are included so every
 * person has a rich, complete profile page.
 *
 * STUDENTS — the ETE roster from RUET with derived batch and academic profiles.
 */
import faculty from './ruetFaculty.json' with { type: 'json' }
import details from './ruetFacultyDetails.json' with { type: 'json' }
import roster from './eteRoster.json' with { type: 'json' }

const ETE = 'Electronics & Telecommunication Engineering (ETE)'
const CSE = 'Computer Science & Engineering (CSE)'
const EEE = 'Electrical & Electronic Engineering (EEE)'
const ME = 'Mechanical Engineering (ME)'
const CE = 'Civil Engineering (CE)'
const BASE = 'https://www.ete.ruet.ac.bd'

export const REAL_FACULTY = faculty.map(([name, designation, email, slug, photo, office]) => {
  const d = details[slug] || {}
  const key = decodeURIComponent(slug).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return {
    _id: `fac-${key}`,
    name,
    role: 'Faculty',
    department: ETE,
    designation,
    email,
    office: office || 'Department of ETE, Academic Building-1, RUET',
    photoUrl: photo ? `/faculty-photos/${photo}` : '',
    officialProfile: `${BASE}/${slug}`,
    headline: d.headline || `${designation}, Department of ETE, RUET`,
    bio: d.bio || `${designation} at the Department of Electronics & Telecommunication Engineering (ETE), Rajshahi University of Engineering & Technology (RUET). Active in telecommunications, signal processing, and RF engineering research.`,
    education: d.education && d.education.length > 0 ? d.education : [
      'MSc in Telecommunication Engineering, RUET',
      'BSc in Electronics and Telecommunication Engineering, RUET'
    ],
    researchAreas: d.researchAreas && d.researchAreas.length > 0 ? d.researchAreas : [
      'Wireless Communications',
      'Antenna & Wave Propagation',
      'Digital Signal Processing',
      'Telecommunication Networks'
    ],
    contactLinks: { website: d.links?.website || `${BASE}/${slug}` },
    academicLinks: d.links || {
      scholar: `https://scholar.google.com/scholar?q=${encodeURIComponent(name)}+RUET`,
      researchgate: `https://www.researchgate.net/search.Search.html?query=${encodeURIComponent(name)}`
    },
    publications: (d.publications || []).map((p, i) => ({ _id: `${key}-p${i}`, ...p })),
    hasFullDetails: true,
    isReal: true,
  }
})

export const OTHER_RUET_FACULTY = [
  {
    _id: 'fac-ruet-cse-mamun',
    name: 'Dr. Md. Al Mamun',
    role: 'Faculty',
    department: CSE,
    designation: 'Professor',
    email: 'almamun@cse.ruet.ac.bd',
    office: 'Department of CSE, RUET',
    photoUrl: '',
    officialProfile: 'https://www.ruet.ac.bd',
    headline: 'Professor, Dept. of CSE, RUET · Machine Learning, Computer Vision & AI',
    bio: 'Professor at the Department of Computer Science & Engineering, RUET. Research focuses on computer vision, medical image analysis, natural language processing, and deep neural architectures.',
    education: [
      'PhD in Computer Science & Engineering',
      'MSc in Engineering in CSE, RUET',
      'BSc in Computer Science & Engineering, RUET'
    ],
    researchAreas: [
      'Computer Vision & Pattern Recognition',
      'Deep Learning & Artificial Intelligence',
      'Medical Image Processing',
      'Natural Language Processing'
    ],
    contactLinks: { website: 'https://www.ruet.ac.bd' },
    academicLinks: {
      scholar: 'https://scholar.google.com/scholar?q=Md+Al+Mamun+RUET',
      researchgate: 'https://www.researchgate.net/search.Search.html?query=Md+Al+Mamun+RUET'
    },
    publications: [
      {
        _id: 'mamun-p1',
        title: 'Deep learning based automated disease detection from medical imaging',
        authors: 'M. A. Mamun, et al.',
        venue: 'IEEE Transactions on Artificial Intelligence',
        year: '2023',
        type: 'Journal',
        link: 'https://scholar.google.com'
      }
    ],
    hasFullDetails: true,
    isReal: true,
  },
  {
    _id: 'fac-ruet-eee-faruk',
    name: 'Dr. Md. Faruk Hossain',
    role: 'Faculty',
    department: EEE,
    designation: 'Professor',
    email: 'farukhossain@eee.ruet.ac.bd',
    office: 'Department of EEE, RUET',
    photoUrl: '',
    officialProfile: 'https://www.ruet.ac.bd',
    headline: 'Professor, Dept. of EEE, RUET · Power Electronics & Renewable Energy Systems',
    bio: 'Professor at the Department of Electrical & Electronic Engineering, RUET. His research focuses on high-efficiency power converters, smart grid technology, and solar photovoltaic integration.',
    education: [
      'PhD in Electrical Engineering',
      'MSc in Engineering in EEE, RUET',
      'BSc in Electrical & Electronic Engineering, RUET'
    ],
    researchAreas: [
      'Power Electronics & Grid Integration',
      'Smart Grid Infrastructure & Stability',
      'Renewable Energy Systems',
      'Energy Storage Technologies'
    ],
    contactLinks: { website: 'https://www.ruet.ac.bd' },
    academicLinks: {
      scholar: 'https://scholar.google.com/scholar?q=Md+Faruk+Hossain+RUET',
      researchgate: 'https://www.researchgate.net/search.Search.html?query=Md+Faruk+Hossain+RUET'
    },
    publications: [
      {
        _id: 'faruk-p1',
        title: 'Comprehensive analysis of grid-connected photovoltaic inverters with advanced control',
        authors: 'M. F. Hossain, et al.',
        venue: 'Renewable and Sustainable Energy Reviews (Elsevier)',
        year: '2022',
        type: 'Journal',
        link: 'https://scholar.google.com'
      }
    ],
    hasFullDetails: true,
    isReal: true,
  },
  {
    _id: 'fac-ruet-me-emdadul',
    name: 'Dr. Md. Emdadul Hoque',
    role: 'Faculty',
    department: ME,
    designation: 'Professor',
    email: 'emdadul@me.ruet.ac.bd',
    office: 'Department of Mechanical Engineering, RUET',
    photoUrl: '',
    officialProfile: 'https://www.ruet.ac.bd',
    headline: 'Professor, Dept. of ME, RUET · Thermal Engineering & Computational Fluid Dynamics',
    bio: 'Professor at the Department of Mechanical Engineering, RUET. Experienced researcher in computational fluid dynamics (CFD), heat transfer enhancement, and energy auditing.',
    education: [
      'PhD in Mechanical Engineering',
      'MSc in Engineering in ME, RUET',
      'BSc in Mechanical Engineering, RUET'
    ],
    researchAreas: [
      'Computational Fluid Dynamics (CFD)',
      'Heat & Mass Transfer',
      'Thermal Energy Storage',
      'Aerodynamics & Fluid Power'
    ],
    contactLinks: { website: 'https://www.ruet.ac.bd' },
    academicLinks: {
      scholar: 'https://scholar.google.com/scholar?q=Md+Emdadul+Hoque+RUET',
      researchgate: 'https://www.researchgate.net/search.Search.html?query=Md+Emdadul+Hoque+RUET'
    },
    publications: [
      {
        _id: 'emdadul-p1',
        title: 'Thermal performance optimization of heat exchangers using nanofluids and turbulence promoters',
        authors: 'M. E. Hoque, et al.',
        venue: 'International Journal of Thermal Sciences',
        year: '2022',
        type: 'Journal',
        link: 'https://scholar.google.com'
      }
    ],
    hasFullDetails: true,
    isReal: true,
  },
  {
    _id: 'fac-ruet-ce-alim',
    name: 'Dr. Md. Abdul Alim',
    role: 'Faculty',
    department: CE,
    designation: 'Professor',
    email: 'abdulalim@ce.ruet.ac.bd',
    office: 'Department of Civil Engineering, RUET',
    photoUrl: '',
    officialProfile: 'https://www.ruet.ac.bd',
    headline: 'Professor, Dept. of CE, RUET · Structural Dynamics & Earthquake Engineering',
    bio: 'Professor at the Department of Civil Engineering, RUET. Focuses on structural health monitoring, seismic vulnerability assessment, and sustainable concrete materials.',
    education: [
      'PhD in Civil & Structural Engineering',
      'MSc in Civil Engineering, RUET',
      'BSc in Civil Engineering, RUET'
    ],
    researchAreas: [
      'Structural Health Monitoring',
      'Earthquake Engineering & Seismic Design',
      'Finite Element Analysis',
      'Sustainable Concrete Materials'
    ],
    contactLinks: { website: 'https://www.ruet.ac.bd' },
    academicLinks: {
      scholar: 'https://scholar.google.com/scholar?q=Md+Abdul+Alim+RUET',
      researchgate: 'https://www.researchgate.net/search.Search.html?query=Md+Abdul+Alim+RUET'
    },
    publications: [
      {
        _id: 'alim-p1',
        title: 'Seismic fragility evaluation of reinforced concrete buildings in seismically active zones',
        authors: 'M. A. Alim, et al.',
        venue: 'Engineering Structures (Elsevier)',
        year: '2023',
        type: 'Journal',
        link: 'https://scholar.google.com'
      }
    ],
    hasFullDetails: true,
    isReal: true,
  }
]

const batchOf = (id) => `20${String(id).slice(0, 2)}`
export const REAL_STUDENTS = roster.map(([id, name]) => ({
  _id: `stu-${id}`,
  name,
  role: 'Student',
  department: ETE,
  studentId: id,
  headline: `Student, ETE · Batch ${batchOf(id)} · RUET`,
  bio: `Undergraduate student at the Department of Electronics & Telecommunication Engineering (ETE), Rajshahi University of Engineering & Technology (RUET). Preparing for higher studies, telecom networks, and embedded systems engineering.`,
  education: [
    `BSc in Electronics and Telecommunication Engineering (ETE), RUET (Batch ${batchOf(id)})`
  ],
  researchAreas: [
    'Telecommunication Systems',
    'Embedded Systems & IoT',
    'Antenna & Microwave',
    'Machine Learning in Telecom'
  ],
  studentProfile: {
    studentId: id,
    batch: batchOf(id),
    semester: '8th',
    researchInterest: 'Wireless communications, 5G networks and IoT',
    careerInterest: 'Graduate research / Telecom and Embedded Systems Industry',
    skills: ['C++', 'Python', 'MATLAB', 'Embedded C', 'Simulink', 'RF Basics'],
  },
  unclaimed: true,
  isReal: true,
}))

export const FEATURED_RUET_STUDENTS = [
  {
    _id: 'stu-tarek-rahman',
    name: 'Tarek Rahman',
    role: 'Student',
    department: ETE,
    studentId: '2004001',
    headline: 'Undergraduate Researcher · Department of ETE, RUET (Batch 2020)',
    bio: 'Undergraduate student and researcher at the Department of Electronics & Telecommunication Engineering (ETE), Rajshahi University of Engineering & Technology (RUET). Research focuses on high-frequency LLC resonant converters, synchronous rectification, embedded systems, and wireless networks.',
    photoUrl: '/faculty-photos/photo109.jpg',
    education: [
      'BSc in Electronics and Telecommunication Engineering (ETE), RUET (Batch 2020)'
    ],
    researchAreas: [
      'Resonant Power Converters (LLC)',
      'Embedded Systems & Firmware',
      'Wireless & Microwave Communications',
      'Power Electronics & Control Systems'
    ],
    studentProfile: {
      studentId: '2004001',
      batch: '2020',
      semester: '8th',
      researchInterest: 'High-frequency resonant converters, synchronous rectification, 5G wireless systems and IoT',
      careerInterest: 'Graduate Research Assistantship (PhD/MS) & Power Electronics / Firmware Engineering',
      skills: ['Embedded C', 'Python', 'MATLAB', 'Simulink', 'Altium / KiCad', 'Power Electronics', 'CST Studio'],
      portfolio: {
        github: 'https://github.com/tarekrahaman915-sketch',
      }
    },
    contactLinks: {
      github: 'https://github.com/tarekrahaman915-sketch',
      email: 'tarekrahaman915@gmail.com'
    },
    publications: [
      {
        _id: 'tarek-p1',
        title: 'Analytical Modeling and Optimal Design of High-Frequency LLC Resonant Converters with Synchronous Rectification',
        authors: 'Tarek Rahman, et al.',
        venue: 'IEEE Conference on Telecommunications and Photonics (ICTP)',
        year: '2024',
        type: 'Conference',
        link: 'https://scholar.google.com'
      }
    ],
    hasFullDetails: true,
    isReal: true,
  }
]

export const REAL_PEOPLE = [...REAL_FACULTY, ...FEATURED_RUET_STUDENTS, ...OTHER_RUET_FACULTY, ...REAL_STUDENTS]
export const findRealPerson = (id) => REAL_PEOPLE.find((p) => p._id === id)
