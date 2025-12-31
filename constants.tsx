
import { Contract, ContractStatus } from './types';

// التاريخ المرجعي للنظام: 2025-12-30
export const SYSTEM_TODAY = new Date('2025-12-30');

export const MOCK_CONTRACTS: Contract[] = [
  {
    id: '1',
    contractNumber: 'Q-2023-001',
    employeeName: 'أحمد بن محمد العتيبي',
    nationalId: '1023456789',
    nationality: 'سعودي',
    jobTitle: 'مهندس برمجيات سينيور',
    contractType: 'محدد المدة',
    workLocation: 'الرياض - المقر الرئيسي',
    gosiNumber: '987654321',
    startDate: '2024-01-01',
    endDate: '2026-12-31', // ساري لمدة سنة كاملة من تاريخ المرجع
    basicSalary: 15000,
    housingAllowance: 3750,
    transportAllowance: 1000,
    otherAllowances: 500,
    probationPeriod: 90,
    status: ContractStatus.ACTIVE,
    daysRemaining: 366,
    companyName: 'شركة الحلول التقنية المتقدمة',
    createdAt: '2024-01-05T10:00:00Z'
  },
  {
    id: '2',
    contractNumber: 'Q-2023-042',
    employeeName: 'سارة بنت خالد الشمري',
    nationalId: '1098765432',
    nationality: 'سعودي',
    jobTitle: 'مديرة تسويق',
    contractType: 'محدد المدة',
    workLocation: 'جدة - فرع الروضة',
    gosiNumber: '123456789',
    startDate: '2025-01-15',
    endDate: '2026-01-15', // سينتهي بعد 16 يوم من تاريخ المرجع (قريب الانتهاء)
    basicSalary: 12000,
    housingAllowance: 3000,
    transportAllowance: 1000,
    otherAllowances: 0,
    probationPeriod: 90,
    status: ContractStatus.EXPIRING_SOON,
    daysRemaining: 16,
    companyName: 'شركة الحلول التقنية المتقدمة',
    createdAt: '2025-01-16T14:30:00Z'
  }
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: 'LayoutDashboard' },
  { id: 'contracts', label: 'إدارة العقود', icon: 'FileText' },
  { id: 'upload', label: 'تسجيل عقد جديد', icon: 'Upload' },
  { id: 'reports', label: 'التقارير', icon: 'BarChart3' },
  { id: 'settings', label: 'الإعدادات', icon: 'Settings' },
  { id: 'docs', label: 'مواصفات النظام', icon: 'BookOpen' },
];
