export type AcademyFacultyType =
  | 'Haute French Balayage & Color Formulation'
  | 'CDSCO Diode Laser Safety & Fitzpatrick Typing'
  | 'Russian Dry Manicure & BIAB Apex Engineering'
  | 'Panchakarma Ayurvedic Marma Lithotherapy';

export interface AcademyCourseModule {
  id: string;
  courseCode: string; // e.g. "ACAD-BALAYAGE-101"
  faculty: AcademyFacultyType;
  title: string;
  instructedBy: string; // e.g. "Master Stylist Kavita Nair"
  durationHours: number;
  ceuCredits: number;
  prerequisiteRole: string;
  skillsAcquired: string[];
  accreditationBody: string; // e.g. "L'Oréal Professionnel Academy Paris", "IADVL Clinical Board"
}

export interface SpecialistSkillDossier {
  staffId: string;
  staffName: string;
  currentRole: string;
  branchName: string;
  completedCertifications: {
    courseCode: string;
    courseTitle: string;
    certifiedOnDate: string;
    validUntilDate: string;
    scorePercent: number;
  }[];
  totalCeuHoursCompleted: number;
  masteryTier: 'Apprentice Specialist' | 'Senior Artisan' | 'Creative Director';
}

export const MASTER_ACADEMY_COURSES: AcademyCourseModule[] = [
  {
    id: 'course-balayage',
    courseCode: 'ACAD-BAL-201',
    faculty: 'Haute French Balayage & Color Formulation',
    title: 'Precision French Balayage, Foilayage & Cortex Bond Safety',
    instructedBy: 'Kavita Nair (Creative Hair Director)',
    durationHours: 32,
    ceuCredits: 4.5,
    prerequisiteRole: 'Junior Stylist or Hair Specialist',
    skillsAcquired: ['V-Board Painting', 'Teasylight Blending', 'Olaplex No. 1 Ratio Calibration', 'Zone Toning'],
    accreditationBody: 'Haute Coiffure Française & L\'Oréal Professionnel',
  },
  {
    id: 'course-laser',
    courseCode: 'ACAD-LHR-301',
    faculty: 'CDSCO Diode Laser Safety & Fitzpatrick Typing',
    title: 'Alma Soprano Diode Laser Physics & Melanin Phototype Protection',
    instructedBy: 'Dr. Radhika Sharma (Dermal Specialist)',
    durationHours: 40,
    ceuCredits: 5.0,
    prerequisiteRole: 'Aesthetic Specialist',
    skillsAcquired: ['Fluence & Pulse Duration Matrix', 'Epidermal Chilling Telemetry', 'Erythema Management'],
    accreditationBody: 'CDSCO Medical Device Safety & IADVL Clinical Board',
  },
  {
    id: 'course-russian',
    courseCode: 'ACAD-NAIL-105',
    faculty: 'Russian Dry Manicure & BIAB Apex Engineering',
    title: 'Diamond E-File Cuticle Pocket Cleanse & BIAB Stress Apex Architecture',
    instructedBy: 'Elena Rostova (Master Nail Architect)',
    durationHours: 24,
    ceuCredits: 3.5,
    prerequisiteRole: 'Nail Artist',
    skillsAcquired: ['Micromotor RPM Control', 'Cuticle Pocket Lifting', 'C-Curve Apex Balance', 'Silicone Polishing'],
    accreditationBody: 'International Nail Artistry Academy',
  },
];

export const SPECIALIST_SKILL_DOSSIERS: SpecialistSkillDossier[] = [
  {
    staffId: 'u-beautician-kavita',
    staffName: 'Kavita Nair',
    currentRole: 'Creative Hair Director',
    branchName: 'Indiranagar 100ft Flagship',
    completedCertifications: [
      {
        courseCode: 'ACAD-BAL-201',
        courseTitle: 'Precision French Balayage & Cortex Bond Safety',
        certifiedOnDate: '2024-03-10',
        validUntilDate: '2027-03-10',
        scorePercent: 99.5,
      },
    ],
    totalCeuHoursCompleted: 78,
    masteryTier: 'Creative Director',
  },
  {
    staffId: 'u-staff-05',
    staffName: 'Deepak Verma',
    currentRole: 'Senior Stylist',
    branchName: 'Indiranagar 100ft Flagship',
    completedCertifications: [
      {
        courseCode: 'ACAD-BAL-201',
        courseTitle: 'Precision French Balayage & Cortex Bond Safety',
        certifiedOnDate: '2025-01-15',
        validUntilDate: '2027-01-15',
        scorePercent: 96.0,
      },
    ],
    totalCeuHoursCompleted: 44,
    masteryTier: 'Senior Artisan',
  },
];
