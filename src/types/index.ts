// MedStar Prototype — Domain Types
// Source: spec.md §資料模型

// ─── Business Hours ───
export type BusinessHour = {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
};

// ─── Clinic ───
export type Clinic = {
  id: string;
  name: string;
  city: string;
  district: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  intro: string;
  businessHours: BusinessHour[];
  transportInfo: string;
  coverImageUrl: string;
  galleryImageUrls: string[];
  trustTags: string[];
  reviewCount: number;
  avgRating: number;
};

// ─── Doctor ───
export type Doctor = {
  id: string;
  clinicId: string;
  name: string;
  photoUrl: string;
  education: string[];
  experience: string[];
  specialties: string[];
  boardCertifications: string[];
  manufacturerCertifications: string[];
  intro: string;
  verified: boolean;
};

// ─── Treatment ───
export type Treatment = {
  id: string;
  clinicId: string;
  name: string;
  category: string;
  isInvasive: boolean;
  directBookingEnabled: boolean;
  priceMin: number | null;
  priceMax: number | null;
  pricingNote: string;
  precautions: string[];
  description: string;
  updatedAt: string;
};

// ─── Review ───
export type ReviewStatus = 'PUBLISHED' | 'INELIGIBLE';

export type Review = {
  id: string;
  appointmentId: string;
  consumerId: string;
  clinicId: string;
  rating: number;
  content: string;
  tags: string[];
  createdAt: string;
  status: ReviewStatus;
  platformVerified: boolean;
};

// ─── Inquiry Thread ───
export type ThreadStatus = 'AI_REPLIED' | 'PENDING_HUMAN' | 'HUMAN_REPLIED';

export type InquiryThread = {
  id: string;
  clinicId: string;
  consumerId: string;
  status: ThreadStatus;
  createdAt: string;
  updatedAt: string;
  convertibleToBooking: boolean;
};

// ─── Inquiry Message ───
export type SenderType = 'CONSUMER' | 'AI' | 'STAFF';

export type InquiryMessage = {
  id: string;
  threadId: string;
  senderType: SenderType;
  content: string;
  createdAt: string;
  safetyFlag: boolean;
};

// ─── Appointment ───
export type AppointmentType = 'DIRECT' | 'MANUAL_REQUEST';
export type AppointmentStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'NEEDS_INFO'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'NO_SHOW';

export type Appointment = {
  id: string;
  consumerId: string;
  clinicId: string;
  treatmentId: string;
  appointmentType: AppointmentType;
  requestedDate: string | null;
  requestedTimeSlot: string | null;
  preferredDateNote: string | null;
  status: AppointmentStatus;
  reminderPreview: string[];
  createdAt: string;
  updatedAt: string;
  reviewEligibleUntil: string | null;
};

// ─── Personal AI ───
export type PersonalAiSuggestedQuestion = {
  id: string;
  text: string;
  category: string;
};

// ─── Clinic FAQ ───
export type ClinicFaq = {
  id: string;
  clinicId: string;
  question: string;
  answer: string;
  escalationKeywords: string[];
  requiredPrecheckFields: string[];
};

// ─── Consumer User (demo) ───
export type ConsumerUser = {
  id: string;
  phone: string;
  status: 'active' | 'locked';
  createdAt: string;
  lastLoginAt: string;
};

// ─── Clinic Account (demo) ───
export type ClinicAccount = {
  clinicId: string;
  account: string;
  password: string;
  clinicName: string;
};

// ─── Dashboard ───
export type DashboardStats = {
  todayAppointments: number;
  pendingAppointments: number;
  pendingHumanChats: number;
  completedTreatments: number;
  pendingReviewInvites: number;
  topTreatments: string[];
  aiHandledCount: number;
};

// ─── Search ───
export type SearchFilters = {
  treatment?: string;
  category?: string;
  isInvasive?: boolean;
  priceMin?: number;
  priceMax?: number;
  city?: string;
  district?: string;
  doctorTag?: string[];
  certification?: string[];
  bookable?: boolean;
  view?: 'list' | 'map';
};

export type ClinicSearchResult = {
  clinicId: string;
  name: string;
  city: string;
  district: string;
  coverImageUrl: string;
  tags: string[];
  distanceLabel?: string;
  topTreatments: string[];
  reviewSummary: {
    avgRating: number;
    count: number;
  };
  hasDirectBooking: boolean;
};

// ─── Map ───
export type MapPin = {
  clinicId: string;
  lat: number;
  lng: number;
  name: string;
  district: string;
};

// ─── Auth Roles ───
export type UserRole = 'guest' | 'consumer' | 'clinic';

// ─── Demo Session ───
export type DemoConsumerSession = {
  role: 'consumer';
  userId: string;
  phone: string;
  lastActivity: number;
};

export type DemoClinicSession = {
  role: 'clinic';
  clinicId: string;
  clinicName: string;
  lastActivity: number;
};

export type DemoSession = DemoConsumerSession | DemoClinicSession;
