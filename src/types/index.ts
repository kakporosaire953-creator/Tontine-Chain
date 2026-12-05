// User types
export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  score: number;
  kycStatus: 'pending' | 'verified' | 'rejected';
  balance: number;
  createdAt: string;
}

// Group/Tontine types
export interface Group {
  id: string;
  name: string;
  code: string;
  contributionAmount: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  startDate: string;
  endDate?: string;
  status: 'pending' | 'active' | 'completed';
  members: GroupMember[];
  currentRound: number;
  totalRounds: number;
  createdAt: string;
}

export interface GroupMember {
  id: string;
  userId: string;
  name: string;
  score: number;
  position: number;
  hasPaid: boolean;
  hasReceived: boolean;
}

// Contribution types
export interface Contribution {
  id: string;
  groupId: string;
  userId: string;
  amount: number;
  round: number;
  status: 'pending' | 'paid' | 'late' | 'missed';
  dueDate: string;
  paidAt?: string;
}

// Payout types
export interface Payout {
  id: string;
  groupId: string;
  userId: string;
  amount: number;
  round: number;
  status: 'pending' | 'completed' | 'failed';
  scheduledDate: string;
  completedAt?: string;
}

// Message types
export interface Message {
  id: string;
  groupId: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: 'payment' | 'payout' | 'reminder' | 'alert';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
