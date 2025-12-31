
export enum ContractStatus {
  ACTIVE = 'ساري',
  EXPIRING_SOON = 'قريب الانتهاء',
  EXPIRED = 'منتهي'
}

export interface Employee {
  id: string;
  name: string;
  nationalId: string;
  nationality: string;
  jobTitle: string;
}

export interface Contract {
  id: string;
  contractNumber: string;
  employeeName: string;
  nationalId: string;
  nationality: string;
  jobTitle: string;
  startDate: string;
  endDate: string;
  contractType: string; // e.g., محدد المدة، غير محدد المدة
  workLocation: string; // الفرع أو المدينة
  gosiNumber?: string;
  basicSalary: number;
  housingAllowance: number;
  transportAllowance: number;
  otherAllowances: number;
  probationPeriod: number; // in days
  status: ContractStatus;
  daysRemaining: number;
  pdfUrl?: string;
  companyName: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  contractId: string;
  message: string;
  type: 'info' | 'warning' | 'error';
  isRead: boolean;
  date: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}

export enum UserRole {
  ADMIN_HR = 'مدير موارد بشرية',
  HR_OFFICER = 'أخصائي موارد بشرية',
  VIEWER = 'مشاهد'
}
