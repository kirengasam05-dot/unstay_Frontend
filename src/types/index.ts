export type Role = 'STUDENT' | 'HOST' | 'EMPLOYER' | 'ADMIN';
export type VerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';
export type ApplicationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';
export type SkillLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type ScheduleType = 'FULL_TIME' | 'PART_TIME' | 'INTERNSHIP';
export type MaterialType = 'VIDEO' | 'PDF' | 'ARTICLE' | 'QUIZ';

export type User = { id: string; fullName: string; email: string; password: string; role: Role; phone?: string; location?: string; profileScore?: number };
export type Housing = { id: string; title: string; location: string; price: number; availability: boolean; verificationStatus: VerificationStatus; hostId: string; image: string; amenities: string[] };
export type Booking = { id: string; userId: string; housingId: string; status: BookingStatus; checkIn: string; checkOut: string };
export type Job = { id: string; title: string; location: string; salary: number; scheduleType: ScheduleType; employerId: string; requiredSkills: string[]; company: string };
export type Application = { id: string; userId: string; jobId: string; status: ApplicationStatus; createdAt: string };
export type Course = { id: string; title: string; description: string; thumbnail: string; category: string; uploadedBy: string; isPublished: boolean; progress?: number };
export type Assignment = { id: string; title: string; courseId: string; skillId: string; questionCount: number; passingScore: number; timeLimit: number; status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'; score?: number };
export type Certificate = { id: string; userId: string; courseId: string; certificateUrl?: string; issuedAt: string };
