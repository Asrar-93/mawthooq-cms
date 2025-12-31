
import React from 'react';
import { 
  Shield, 
  Database, 
  Workflow, 
  Settings, 
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

const SystemDocs: React.FC = () => {
  return (
    <div className="space-y-12 pb-12 animate-in fade-in duration-500">
      <div className="bg-slate-900 text-white p-10 rounded-3xl space-y-4">
        <h2 className="text-3xl font-bold tracking-tight">مواصفات نظام موثوق (CMS)</h2>
        <p className="text-slate-400 max-w-3xl leading-relaxed">
          تم تصميم هذا النظام ليكون الحل الأمثل لإدارة عقود العمل في الشركات السعودية، مع التركيز على الأتمتة والامتثال الكامل لنظام العمل ومنصة قوى.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* A. Scope */}
        <DocSection title="أ) نطاق النظام (Scope)" icon={<Settings size={20} className="text-blue-500" />}>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• تحويل عقود قوى PDF إلى بيانات رقمية مهيكلة.</li>
            <li>• تتبع حي لحالة العقود (ساري/قريب انتهاء/منتهي).</li>
            <li>• إدارة التنبيهات الذكية عبر قنوات متعددة.</li>
            <li>• توليد تقارير امتثال لمدراء الموارد البشرية.</li>
          </ul>
        </DocSection>

        {/* C. DB Schema */}
        <DocSection title="ج) قاعدة البيانات (Database Schema)" icon={<Database size={20} className="text-emerald-500" />}>
          <div className="space-y-4">
            <div className="text-xs font-mono bg-slate-50 p-3 rounded-lg border border-slate-200">
              <strong>contracts:</strong> id, employee_id, contract_ref, start_date, end_date, basic_salary, housing, transport, status...
            </div>
            <div className="text-xs font-mono bg-slate-50 p-3 rounded-lg border border-slate-200">
              <strong>notifications:</strong> id, contract_id, channel, sent_at, status...
            </div>
          </div>
        </DocSection>

        {/* E. Business Rules */}
        <DocSection title="هـ) قواعد التصنيف (Business Rules)" icon={<CheckCircle size={20} className="text-amber-500" />}>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-sm"><strong>ساري:</strong> التاريخ الحالي &lt; تاريخ النهاية</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span className="text-sm"><strong>قريب الانتهاء:</strong> الأيام المتبقية ≤ 30 يوم (قابلة للتعديل)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              <span className="text-sm"><strong>منتهي:</strong> تاريخ اليوم &gt; تاريخ النهاية</span>
            </div>
          </div>
        </DocSection>

        {/* G. Security */}
        <DocSection title="ز) الأمان والامتثال" icon={<Shield size={20} className="text-rose-500" />}>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• تشفير الملفات المرفوعة بنظام AES-256.</li>
            <li>• سجل تتبع التغييرات (Audit Log) لكل عملية.</li>
            <li>• تخزين البيانات في خوادم داخل المملكة (متطلب استضافة محلي).</li>
            <li>• صلاحيات دقيقة مبنية على الأدوار (RBAC).</li>
          </ul>
        </DocSection>
      </div>

      {/* D. Workflow Visual Representation */}
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3">
          <Workflow size={24} className="text-indigo-600" /> سير عمل النظام (Workflows)
        </h3>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <WorkflowStep number="1" title="الرفع والمعالجة" desc="رفع عقد PDF واستخراج البيانات عبر محرك OCR" />
          <div className="hidden md:block h-0.5 w-12 bg-slate-100"></div>
          <WorkflowStep number="2" title="المراجعة والحفظ" desc="تأكيد صحة البيانات وحفظها في قاعدة البيانات" />
          <div className="hidden md:block h-0.5 w-12 bg-slate-100"></div>
          <WorkflowStep number="3" title="المراقبة والتنبيه" desc="مجدول يومي يفحص التواريخ ويرسل التنبيهات" />
          <div className="hidden md:block h-0.5 w-12 bg-slate-100"></div>
          <WorkflowStep number="4" title="التقارير والذكاء" desc="تحليل البيانات وتصدير التقارير التنفيذية" />
        </div>
      </div>

      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex gap-4">
        <Info className="text-amber-600 flex-shrink-0" size={24} />
        <div>
          <h4 className="font-bold text-amber-900 mb-1">خطة استخراج بيانات PDF (قوى)</h4>
          <p className="text-sm text-amber-800 leading-relaxed">
            يتم البحث عن الكلمات المفتاحية في عقد قوى الموحد مثل "رقم العقد"، "اسم الموظف الطرف الثاني"، "الأجر الأساسي". في حال فشل الاستخراج التلقائي، يتم تحويل المستخدم لشاشة الإدخال اليدوي مع تمييز الحقول التي تتطلب انتباهاً.
          </p>
        </div>
      </div>
    </div>
  );
};

const DocSection: React.FC<{ title: string, icon: React.ReactNode, children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-3 border-b border-slate-50 pb-4">
      {icon}
      {title}
    </h3>
    {children}
  </div>
);

const WorkflowStep: React.FC<{ number: string, title: string, desc: string }> = ({ number, title, desc }) => (
  <div className="flex flex-col items-center text-center space-y-3 flex-1">
    <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">
      {number}
    </div>
    <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

export default SystemDocs;
