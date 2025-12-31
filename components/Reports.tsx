
import React, { useState } from 'react';
import { 
  FileDown, 
  Printer, 
  Calendar, 
  Filter,
  BarChart,
  PieChart as PieIcon,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  FileText,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { Contract, ContractStatus } from '../types';
import { generateHRReport } from '../services/geminiService';

interface ReportsProps {
  contracts: Contract[];
}

const Reports: React.FC<ReportsProps> = ({ contracts }) => {
  const [reportType, setReportType] = useState<string>('all');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [aiSummary, setAiSummary] = useState<string>('');

  // فلترة العقود بناءً على نوع التقرير
  const filteredContracts = contracts.filter(c => {
    if (reportType === 'all') return true;
    if (reportType === 'expiring') return c.status === ContractStatus.EXPIRING_SOON;
    if (reportType === 'expired') return c.status === ContractStatus.EXPIRED;
    return true;
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // استدعاء Gemini لتوليد ملخص ذكي
      const summary = await generateHRReport(filteredContracts);
      setAiSummary(summary);
      setShowPreview(true);
    } catch (error) {
      console.error("Report generation failed", error);
      alert("حدث خطأ أثناء توليد التقرير الذكي");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (showPreview) {
    return (
      <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between print:hidden">
          <button 
            onClick={() => setShowPreview(false)}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-bold"
          >
            <ArrowRight size={20} />
            العودة للإعدادات
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl hover:bg-slate-800 shadow-lg font-bold"
          >
            <Printer size={20} />
            طباعة / حفظ PDF
          </button>
        </div>

        {/* منطقة المعاينة الطباعية */}
        <div id="printable-report" className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 min-h-[1100px] text-right font-sans">
          {/* ترويسة التقرير */}
          <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8 mb-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900">تقرير الموارد البشرية</h1>
              <p className="text-slate-500 font-bold">نظام موثوق لإدارة العقود</p>
              <div className="flex items-center gap-4 text-sm text-slate-400 mt-4">
                <span className="flex items-center gap-1"><Calendar size={14} /> تاريخ الإصدار: {new Date().toLocaleDateString('ar-SA')}</span>
                <span className="flex items-center gap-1 font-mono uppercase">REF: {Math.random().toString(36).substr(2, 9)}</span>
              </div>
            </div>
            <div className="bg-slate-900 text-white p-4 rounded-2xl">
              <FileText size={40} />
            </div>
          </div>

          {/* نوع التقرير */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 bg-slate-50 px-4 py-2 rounded-lg inline-block border-r-4 border-emerald-500">
              نوع التقرير: {reportType === 'all' ? 'بيان العقود الشامل' : reportType === 'expiring' ? 'العقود القريبة من الانتهاء' : 'العقود المنتهية'}
            </h2>
          </div>

          {/* ملخص الذكاء الاصطناعي */}
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl mb-8 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 font-black">
              <Sparkles size={20} />
              <span>الملخص التنفيذي (تحليل ذكي)</span>
            </div>
            <p className="text-emerald-900 leading-relaxed text-sm whitespace-pre-wrap">
              {aiSummary}
            </p>
          </div>

          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="border border-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs font-bold text-slate-500 mb-1">إجمالي السجلات</p>
              <p className="text-2xl font-black text-slate-900">{filteredContracts.length}</p>
            </div>
            <div className="border border-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs font-bold text-slate-500 mb-1">متوسط الأيام المتبقية</p>
              <p className="text-2xl font-black text-slate-900">
                {filteredContracts.length > 0 
                  ? Math.round(filteredContracts.reduce((acc, c) => acc + c.daysRemaining, 0) / filteredContracts.length) 
                  : 0} يوم
              </p>
            </div>
            <div className="border border-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs font-bold text-slate-500 mb-1">إجمالي الرواتب الأساسية</p>
              <p className="text-2xl font-black text-emerald-600">
                {filteredContracts.reduce((acc, c) => acc + c.basicSalary, 0).toLocaleString()} <span className="text-xs">ر.س</span>
              </p>
            </div>
          </div>

          {/* جدول البيانات التفصيلي */}
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs">
                <th className="p-3 text-right">رقم العقد</th>
                <th className="p-3 text-right">اسم الموظف</th>
                <th className="p-3 text-right">المسمى الوظيفي</th>
                <th className="p-3 text-center">تاريخ الانتهاء</th>
                <th className="p-3 text-center">أيام متبقية</th>
                <th className="p-3 text-center">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 border-b border-slate-100">
              {filteredContracts.map((c) => (
                <tr key={c.id} className="text-xs">
                  <td className="p-3 font-mono text-slate-500">{c.contractNumber}</td>
                  <td className="p-3 font-bold text-slate-800">{c.employeeName}</td>
                  <td className="p-3 text-slate-600">{c.jobTitle}</td>
                  <td className="p-3 text-center text-slate-600">{c.endDate}</td>
                  <td className="p-3 text-center font-bold">{c.daysRemaining}</td>
                  <td className="p-3 text-center">
                     <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                       c.status === ContractStatus.ACTIVE ? 'bg-emerald-50 text-emerald-700' :
                       c.status === ContractStatus.EXPIRING_SOON ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                     }`}>
                       {c.status}
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* تذييل التقرير */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
            <p>تم استخراج هذا التقرير آلياً عبر نظام موثوق لإدارة العقود</p>
            <p>الصفحة 1 من 1</p>
          </div>
        </div>

        {/* CSS للطباعة */}
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            body { background: white !important; }
            aside, header, nav, button, .print\\:hidden { display: none !important; }
            main { padding: 0 !important; margin: 0 !important; }
            .max-w-7xl { max-width: 100% !important; }
            #printable-report { 
              border: none !important; 
              box-shadow: none !important; 
              padding: 0 !important;
              width: 100% !important;
            }
          }
        `}} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-right">
          <h2 className="text-2xl font-bold text-slate-800">تقارير الموارد البشرية</h2>
          <p className="text-slate-500">استخرج تقارير تفصيلية عن حالة العقود والالتزام بنظام العمل</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-slate-100 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold">
            <Calendar size={18} />
            تاريخ اليوم: {new Date().toLocaleDateString('ar-SA')}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-right">
        {/* Sidebar Options */}
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-100">
            <p className="text-xs font-bold text-slate-500">اختر نوع التقرير</p>
          </div>
          <div className="p-2 space-y-1">
            <ReportOption 
              active={reportType === 'all'} 
              onClick={() => setReportType('all')}
              label="تقرير العقود الشامل"
              icon={<BarChart size={18} />}
              count={contracts.length}
            />
            <ReportOption 
              active={reportType === 'expiring'} 
              onClick={() => setReportType('expiring')}
              label="العقود القريبة من الانتهاء"
              icon={<AlertTriangle size={18} />}
              count={contracts.filter(c => c.status === ContractStatus.EXPIRING_SOON).length}
              color="text-amber-600"
            />
            <ReportOption 
              active={reportType === 'expired'} 
              onClick={() => setReportType('expired')}
              label="تقرير العقود المنتهية"
              icon={<Clock size={18} />}
              count={contracts.filter(c => c.status === ContractStatus.EXPIRED).length}
              color="text-rose-600"
            />
          </div>
        </div>

        {/* Report Preview / Generation */}
        <div className="lg:col-span-3 bg-white p-12 rounded-2xl shadow-sm border border-slate-100 min-h-[500px] flex flex-col items-center justify-center text-center space-y-6">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${isGenerating ? 'bg-emerald-100 text-emerald-600 animate-pulse' : 'bg-slate-50 text-slate-400'}`}>
             <FileDown size={40} strokeWidth={1.5} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-800">توليد تقرير: {reportType === 'all' ? 'الشامل' : reportType === 'expiring' ? 'قريب الانتهاء' : 'المنتهية'}</h3>
            <p className="text-slate-500 max-w-sm">سيقوم النظام بتحليل {filteredContracts.length} عقد وتوليد ملخص تنفيذي ذكي قبل التحميل</p>
          </div>
          
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || filteredContracts.length === 0}
            className={`px-12 py-4 rounded-2xl font-bold transition-all shadow-xl flex items-center gap-3 ${
              filteredContracts.length === 0 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                جاري تحليل البيانات...
              </>
            ) : (
              <>
                <Sparkles size={20} className="text-emerald-400" />
                توليد التقرير بالذكاء الاصطناعي
              </>
            )}
          </button>

          {filteredContracts.length === 0 && (
            <p className="text-rose-500 text-xs font-bold flex items-center gap-1">
              <AlertTriangle size={14} /> لا توجد بيانات متاحة لهذا النوع من التقارير حالياً
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-12 border-t border-slate-100 w-full max-w-lg">
            <ReportFeature icon={<CheckCircle2 size={14} />} text="تحليل Gemini 3 Flash" />
            <ReportFeature icon={<CheckCircle2 size={14} />} text="جاهز للطباعة المباشرة" />
            <ReportFeature icon={<CheckCircle2 size={14} />} text="إحصائيات فورية" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ReportOption: React.FC<{ 
  active: boolean, 
  onClick: () => void, 
  label: string, 
  icon: React.ReactNode,
  count: number,
  color?: string
}> = ({ active, onClick, label, icon, count, color = "text-slate-400" }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all text-sm font-medium ${active ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'text-slate-600 hover:bg-slate-50'}`}
  >
    <div className="flex items-center gap-3">
      <span className={active ? 'text-white' : color}>{icon}</span>
      {label}
    </div>
    <span className={`text-[10px] px-2 py-0.5 rounded-full ${active ? 'bg-slate-700' : 'bg-slate-100'}`}>
      {count}
    </span>
  </button>
);

const ReportFeature: React.FC<{ icon: React.ReactNode, text: string }> = ({ icon, text }) => (
  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
    <span className="text-emerald-500">{icon}</span>
    {text}
  </div>
);

export default Reports;
