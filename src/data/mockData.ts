import type { User, Housing, Booking, Job, Application, Course, Assignment, Certificate } from '../types';

export const users: User[] = [
  { id: 'u1', fullName: 'Sam Student', email: 'student@unistay.com', password: 'password123', role: 'STUDENT', phone: '+250780000001', location: 'Kigali', profileScore: 74 },
  { id: 'u2', fullName: 'Grace Host', email: 'host@unistay.com', password: 'password123', role: 'HOST', phone: '+250780000002', location: 'Kacyiru', profileScore: 90 },
  { id: 'u3', fullName: 'Eric Employer', email: 'employer@unistay.com', password: 'password123', role: 'EMPLOYER', phone: '+250780000003', location: 'Nyarutarama', profileScore: 88 },
  { id: 'u4', fullName: 'Admin Manager', email: 'admin@unistay.com', password: 'password123', role: 'ADMIN', phone: '+250780000004', location: 'Kigali', profileScore: 100 }
];

export const housings: Housing[] = [
  { id: 'h1', title: 'Modern Student Studio', location: 'Kacyiru, Kigali', price: 180000, availability: true, verificationStatus: 'VERIFIED', hostId: 'u2', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop', amenities: ['WiFi','Security','Study desk'] },
  { id: 'h2', title: 'Shared Apartment Near Campus', location: 'Remera, Kigali', price: 120000, availability: true, verificationStatus: 'VERIFIED', hostId: 'u2', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop', amenities: ['Kitchen','Water','Transport nearby'] },
  { id: 'h3', title: 'Quiet Room for Students', location: 'Gikondo, Kigali', price: 95000, availability: false, verificationStatus: 'PENDING', hostId: 'u2', image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1200&auto=format&fit=crop', amenities: ['Private room','Electricity','Wardrobe'] }
];

export const bookings: Booking[] = [
  { id: 'b1', userId: 'u1', housingId: 'h1', status: 'PENDING', checkIn: '2026-06-01', checkOut: '2026-12-01' },
  { id: 'b2', userId: 'u1', housingId: 'h2', status: 'CONFIRMED', checkIn: '2026-01-10', checkOut: '2026-05-30' }
];

export const jobs: Job[] = [
  { id: 'j1', title: 'Frontend Intern', location: 'Kigali / Hybrid', salary: 150000, scheduleType: 'INTERNSHIP', employerId: 'u3', company: 'Kigali Digital Lab', requiredSkills: ['React','TypeScript','Communication'] },
  { id: 'j2', title: 'Customer Support Assistant', location: 'Remote', salary: 100000, scheduleType: 'PART_TIME', employerId: 'u3', company: 'EduConnect', requiredSkills: ['Communication','Email writing'] },
  { id: 'j3', title: 'Data Entry Assistant', location: 'Kigali', salary: 90000, scheduleType: 'PART_TIME', employerId: 'u3', company: 'SkillBridge', requiredSkills: ['Excel','Accuracy'] }
];

export const applications: Application[] = [
  { id: 'a1', userId: 'u1', jobId: 'j1', status: 'PENDING', createdAt: '2026-05-19' },
  { id: 'a2', userId: 'u1', jobId: 'j2', status: 'ACCEPTED', createdAt: '2026-05-12' }
];

export const courses: Course[] = [
  { id: 'c1', title: 'Professional Communication', description: 'Learn workplace email, interview, and presentation skills.', thumbnail: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop', category: 'Communication', uploadedBy: 'u3', isPublished: true, progress: 70 },
  { id: 'c2', title: 'React for Junior Developers', description: 'Build dashboards, forms, and frontend features with React.', thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop', category: 'Digital Skills', uploadedBy: 'u3', isPublished: true, progress: 35 },
  { id: 'c3', title: 'Financial Literacy for Students', description: 'Budgeting, saving, and managing part-time income.', thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop', category: 'Finance', uploadedBy: 'u3', isPublished: true, progress: 100 }
];

export const assignments: Assignment[] = [
  { id: 'as1', title: 'Communication Final Exam', courseId: 'c1', skillId: 's1', questionCount: 20, passingScore: 70, timeLimit: 30, status: 'IN_PROGRESS' },
  { id: 'as2', title: 'React Components Assignment', courseId: 'c2', skillId: 's2', questionCount: 15, passingScore: 70, timeLimit: 45, status: 'NOT_STARTED' },
  { id: 'as3', title: 'Finance Certification Exam', courseId: 'c3', skillId: 's3', questionCount: 25, passingScore: 70, timeLimit: 40, status: 'COMPLETED', score: 86 }
];

export const certificates: Certificate[] = [
  { id: 'cert1', userId: 'u1', courseId: 'c3', certificateUrl: '#', issuedAt: '2026-05-20' }
];

export const notifications = [
  { id:'n1', title:'Housing booking pending host confirmation', body:'Modern Student Studio booking is waiting for host confirmation before payment.', type:'housing' },
  { id:'n2', title:'Course exam available', body:'Professional Communication final exam is now open.', type:'skills' },
  { id:'n3', title:'Job application accepted', body:'EduConnect accepted your Customer Support Assistant application.', type:'job' }
];

export const emails = [
  { id:'e1', from:'UniStay+ Notifications', subject:'Booking request received', preview:'Your booking request was sent to the host for confirmation.' },
  { id:'e2', from:'Kigali Digital Lab', subject:'Frontend Intern application', preview:'Thank you for applying. Your application is under review.' }
];
