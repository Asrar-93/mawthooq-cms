
import React, { useState } from 'react';
import { 
  MoreVertical, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Edit3, 
  Eye,
  Calendar,
  ExternalLink,
  FileText,
  FileCheck,
  FileSearch,
  FileSpreadsheet,
  ChevronDown
} from 'lucide-react';
import { Contract, ContractStatus } from '../types';
import { exportToCSV } from '../services/exportService';

interface ContractListProps {
  contracts: Contract[];
  onDelete: (id: string) => void;
}

const ContractList: React.FC<ContractListProps> = ({ contracts, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isExportOpen, setIsExportOpen] = useState(false);

  const filteredContracts = contracts.filter(c => {
    const matchesSearch = c.employeeName.includes(searchTerm) || c.contractNumber.includes(searchTerm);
    const matchesFilter = filterStatus === 'all' || 
      (filterStatus === 'active' && c.status === ContractStatus.ACTIVE) ||
      (filterStatus === 'expiring' && c.status === ContractStatus.EXPIRING_SOON) ||
      (filterStatus === 'expired' && c.status === ContractStatus.EXPIRED);
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: ContractStatus) => {
    switch (status) {
      case ContractStatus.ACTIVE: return 'bg-emerald-100 text-emerald-700';
      case ContractStatus.EXPIRING_SOON: return 'bg-amber-100 text-amber-700';
      case ContractStatus.EXPIRED: return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const handleExportCSV = () => {
    exportToCSV(filteredContracts);
    setIsExportOpen(false);
  };

  const handleExportPDF = () => {
    window.print();
    setIsExportOpen(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-4 duration-500 print:shadow-none print:border-none">
      {/* Header - Hidden on Print */}
      <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 items-center justify-between print:hidden">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="ابحث باسم الموظف أو رقم العقد..." 
              className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-600 outline-none font-bold cursor-pointer"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">كل الحالات</option>
            <option value="active">ساري</option>
            <option value="expiring">قريب الانتهاء</option>
            <option value="expired">منتهي</option>
          </select>
        </div>
        
        <div className="relative w-full md:w-auto">
          <button 
            onClick={() => setIsExportOpen(!isExportOpen)}
            className="w-full md:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-all text-sm font-bold shadow-lg shadow-slate-900/10"
          >
            <Download size={18} /> 
            تصدير البيانات
            <ChevronDown size={14} className={`transition-transform duration-200 ${isExportOpen ? 'rotate-180' : ''}`} />
          </button>

          {isExportOpen && (
            <div className="absolute left-0 mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-2xl z-20 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
               <button 
                 onClick={handleExportCSV}
                 className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors text-right"
               >
                 <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg">
                    <FileSpreadsheet size={16} />
                 </div>
                 <div className="flex flex-col items-start">
                   <span className="font-bold">تصدير إلى Excel</span>
                   <span className="text-[10px] opacity-70">صيغة CSV متوافقة</span>
                 </div>
               </button>
               <button 
                 onClick={handleExportPDF}
                 className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-rose-50 hover:text-rose-700 transition-colors text-right border-t border-slate-50"
               >
                 <div className="p-1.5 bg-rose-100 text-rose-600 rounded-lg">
                    <FileText size={16} />
                 </div>
                 <div className="flex flex-col items-start">
                   <span className="font-bold">حفظ كـ PDF</span>
                   <span className="text-[10px] opacity-70">جاهز للطباعة المباشرة</span>
                 </div>
               </button>
            </div>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="hidden print:block p-8 mb-4 border-b-2 border-slate-900">
           <h1 className="text-2xl font-bold">تقرير قائمة العقود</h1>
           <p className="text-sm text-slate-500">مستخرج بتاريخ: {new Date().toLocaleDateString('ar-SA')}</p>
        </div>
        
        <table className="w-full text-right">
          <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider print:bg-slate-100">
            <tr>
              <th className="px-6 py-4">الموظف / العقد</th>
              <th className="px-6 py-4">المسمى الوظيفي</th>
              <th className="px-6 py-4 text-center">بداية / نهاية العقد</th>
              <th className="px-6 py-4 text-center">الحالة</th>
              <th className="px-6 py-4 text-center print:hidden">المرفقات</th>
              <th className="px-6 py-4 text-center print:hidden">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredContracts.map((contract) => (
              <tr key={contract.id} className="hover:bg-slate-50/80 transition-colors group print:break-inside-avoid">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold print:hidden">
                      {contract.employeeName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{contract.employeeName}</p>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">{contract.contractNumber}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-600 font-medium">{contract.jobTitle}</p>
                  <p className="text-xs text-slate-400">{contract.nationality}</p>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="inline-flex flex-col gap-1 items-center">
                    <span className="text-[10px] text-slate-400 font-medium">{contract.startDate}</span>
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                      <Calendar size={12} className="print:hidden" /> {contract.endDate}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${getStatusColor(contract.status)}`}>
                    {contract.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center print:hidden">
                  {contract.pdfUrl ? (
                    <a 
                      href={contract.pdfUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:text-rose-600 bg-rose-50 px-2 py-1 rounded-lg border border-rose-100 transition-colors"
                    >
                      <FileText size={14} /> PDF
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">لا يوجد</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center print:hidden">
                  <div className="flex items-center justify-center gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="عرض التفاصيل">
                      <Eye size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-emerald-600 transition-colors" title="تعديل">
                      <Edit3 size={18} />
                    </button>
                    <button 
                      className="p-2 text-slate-400 hover:text-rose-600 transition-colors" 
                      title="حذف"
                      onClick={() => onDelete(contract.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredContracts.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <FileSearch size={48} strokeWidth={1} />
                    <p className="text-sm font-medium">لم يتم العثور على عقود لتصديرها</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Print Specific Footer */}
      <div className="hidden print:block p-4 mt-8 text-[10px] text-slate-400 text-center border-t border-slate-100">
         تم استخراج هذا البيان عبر منصة موثوق CMS لإدارة عقود قوى
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          aside, header, nav, .print\\:hidden { display: none !important; }
          main { padding: 0 !important; margin: 0 !important; }
          .max-w-7xl { max-width: 100% !important; }
          body { background: white !important; }
          .rounded-2xl { border-radius: 0 !important; }
          table { font-size: 10pt !important; }
        }
      `}} />
    </div>
  );
};

export default ContractList;
