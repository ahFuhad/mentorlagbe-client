export type Role = "student" | "tutor" | "admin";
export type Plan = "free" | "pro";
export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  image?: string;
  role: Role;
  plan?: Plan;
  phone?: string;
  bio?: string;
}
export interface Tuition {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location?: string;
  monthlyFee: number;
  daysPerWeek: number;
  bannerImage?: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  approvalStatus?: string;
  isActive?: boolean;
  createdAt?: string;
}
export interface Application {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  monthlyFee: number;
  tutorEmail: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  preferredSchedule: string;
  studentNote?: string;
  status: "pending" | "accepted" | "rejected";
  appliedAt: string;
}
export interface ApiResult<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: { page: number; limit: number; total: number; pages: number };
}

export interface DashboardStats {
  totalApplied?: number;
  accepted?: number;
  pending?: number;

  totalTuitions?: number;
  activeApproved?: number;
  applicants?: number;

  users?: number;
  tutors?: number;
  pendingTuitions?: number;
  approvedTuitions?: number;
  revenue?: number;
}
export interface TuitionFormValues {
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location: string;
  monthlyFee: string;
  daysPerWeek: string;
  description: string;
}

export interface ProfileFormValues {
  name: string;
  phone: string;
  bio: string;
  image: string;
}

export interface PaymentRecord {
  _id: string;
  userName: string;
  userEmail: string;
  planName: string;
  amount: number;
  currency?: string;
  transactionId: string;
  paidAt?: string;
}

export interface ApiListResponse<T> {
  success?: boolean;
  data: T[];
}
