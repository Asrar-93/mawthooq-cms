
import { Contract } from "../types";

/**
 * تصدير قائمة العقود إلى ملف CSV متوافق مع Excel واللغة العربية
 */
export const exportToCSV = (contracts: Contract[]) => {
  // العناوين العربية للأعمدة
  const headers = [
    "رقم العقد",
    "اسم الموظف",
    "رقم الهوية",
    "المسمى الوظيفي",
    "الجنسية",
    "بداية العقد",
    "نهاية العقد",
    "نوع العقد",
    "الراتب الأساسي",
    "الحالة"
  ];

  // تحويل البيانات إلى صفوف
  const rows = contracts.map(c => [
    c.contractNumber,
    c.employeeName,
    c.nationalId,
    c.jobTitle,
    c.nationality,
    c.startDate,
    c.endDate,
    c.contractType,
    c.basicSalary,
    c.status
  ]);

  // دمج العناوين والصفوف
  const csvContent = [
    headers.join(","),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
  ].join("\n");

  // إضافة BOM لضمان دعم اللغة العربية في Excel
  const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `contracts_report_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
