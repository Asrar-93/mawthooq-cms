
import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  Loader2, 
  CheckCircle2, 
  Sparkles,
  Save,
  X,
  Briefcase,
  Fingerprint,
  FileSearch,
  AlertCircle,
  Clock
} from 'lucide-react';
import { Contract, ContractStatus } from '../types';
import { extractDataFromQiwaPDF } from '../services/geminiService';
import { SYSTEM_TODAY } from '../constants';

interface ContractRegistrationProps {
  onSave: (contract: Contract) => void;
}

const ContractRegistration: React.FC<ContractRegistrationProps> = ({ onSave }) => {
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2>(1); 
  const [formData, setFormData] = useState<Partial<Contract>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile && uploadedFile.type === 'application/pdf') {
      setError(null);
      setFile(uploadedFile);
      setFileUrl(URL.createObjectURL(uploadedFile));
      setIsProcessing(true);
      
      try {
        const extracted = await extractDataFromQiwaPDF(uploadedFile);
        setFormData(extracted);
        setStep(2);
      } catch (err: any) {
        console.error("Extraction failed", err);
        setError("عذراً، واجهنا مشكلة في قراءة العقد بالذكاء الاصطناعي. يمكنك إكمال البيانات يدوياً.");
        setFormData({});
        setStep(2);
      } finally {
        setIsProcessing(false);
      }
    } else {
      alert("يرجى رفع ملف بصيغة PDF فقط");
    }
  };

  const validateForm = () => {
    if (!formData.employeeName || !formData.nationalId || !formData.jobTitle || !formData.startDate || !formData.endDate) {
      setError("يرجى ملء كافة الحقول الأساسية (الاسم، الهوية، المسمى الوظيفي، والتواريخ)");
      return false;
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (end <= start) {
      setError("تاريخ نهاية العقد يجب أن يكون بعد تاريخ البداية");
      return false;
    }

    if (formData.probationPeriod && formData.probationPeriod < 0) {
      setError("مدة التجربة لا يمكن أن تكون قيمة سالبة");
      return false;
    }

    return true;
  };

  const handleManualSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) return;

    // حساب الأيام المتبقية بناءً على تاريخ النظام المرجعي 30-12-2025
    const endDateObj = new Date(formData.endDate!);
    const timeDiff = endDateObj.getTime() - SYSTEM_TODAY.getTime();
    const daysRemaining = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    let status = ContractStatus.ACTIVE;
    if (daysRemaining <= 0) {
      status = ContractStatus.EXPIRED;
    } else if (daysRemaining <= 30) {
      status = ContractStatus.EXPIRING_SOON;
    }

    const newContract: Contract = {
      id: Math.random().toString(36).substr(2, 9),
      contractNumber: formData.contractNumber || `TMP-${Date.now()}`,
      employeeName: formData.employeeName || '',
      nationalId: formData.nationalId || '',
      nationality: formData.nationality || 'سعودي',
      jobTitle: formData.jobTitle || '',
      contractType: formData.contractType || 'محدد المدة',
      workLocation: formData.workLocation || 'الرياض',
      gosiNumber: formData.gosiNumber || '',
      startDate: formData.startDate || '',
      endDate: formData.endDate || '',
      basicSalary: Number(formData.basicSalary) || 0,
      housingAllowance: Number(formData.housingAllowance) || 0,
      transportAllowance: Number(formData.transportAllowance) || 0,
      otherAllowances: Number(formData.otherAllowances) || 0,
      probationPeriod: Number(formData.probationPeriod) || 90,
      status: status,
      daysRemaining: daysRemaining,
      companyName: formData.companyName || 'شركة الحلول التقنية المتقدمة',
      pdfUrl: fileUrl,
      createdAt: new Date().toISOString()
    };
    onSave(newContract);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
      {step === 1 ? (
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100 text-center space-y-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-emerald-50 text-emerald-600 rounded-3xl mb-4">
            <Upload size={48} strokeWidth={1.5} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-800">تسجيل عقد جديد</h2>
            <p className="text-slate-500 max-w-md mx-auto">ارفع نسخة PDF من عقد قوى وسيتكفل النظام باستخراج البيانات الأساسية مثل (رقم الهوية، المسمى، مدة التجربة)</p>
          </div>
          
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-12 transition-all cursor-pointer group hover:border-emerald-500 hover:bg-emerald-50/30 ${isProcessing ? 'pointer-events-none' : ''}`}
          >
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept=".pdf" 
              onChange={handleFileUpload} 
            />
            {isProcessing ? (
              <div className="flex flex-col items-center gap-4 py-4">
                <Loader2 size={48} className="animate-spin text-emerald-600" />
                <div className="space-y-1">
                  <p className="text-emerald-700 font-black animate-pulse text-lg">جاري معالجة العقد ذكياً...</p>
                  <p className="text-slate-400 text-xs">نقرأ الآن بيانات الهوية والرواتب وفترة التجربة</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-all">
                  <FileText size={32} />
                </div>
                <div className="space-y-1">
                  <p className="text-slate-600 font-bold">اضغط هنا لرفع عقد PDF</p>
                  <p className="text-xs text-slate-400 font-medium italic">سيوفر عليك النظام عناء الإدخال اليدوي بنسبة 90%</p>
                </div>
              </div>
            )}
          </div>
          <div className="bg-slate-50 p-3 rounded-xl inline-block border border-slate-100">
            <p className="text-[10px] text-slate-400 font-bold">التاريخ المرجعي للنظام: {SYSTEM_TODAY.toLocaleDateString('ar-SA')}</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleManualSave} className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-12">
          <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-emerald-400" />
              <div>
                <h3 className="font-bold text-lg">مراجعة بيانات الموظف والعقد</h3>
                <p className="text-xs text-slate-400">يرجى التأكد من دقة الحقول المستخرجة قبل الاعتماد النهائي</p>
              </div>
            </div>
            <button 
              type="button" 
              onClick={() => setStep(1)}
              className="p-2 hover:bg-slate-800 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-8 space-y-10">
            {error && (
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl flex gap-3 text-rose-700 animate-in shake duration-300">
                <AlertCircle size={20} className="flex-shrink-0" />
                <p className="text-sm font-bold">{error}</p>
              </div>
            )}

            {/* Employee Data Section */}
            <div className="space-y-6">
              <h4 className="font-bold text-slate-800 flex items-center gap-2 border-r-4 border-emerald-500 pr-3">
                <Fingerprint size={20} className="text-emerald-600" /> 
                بيانات الموظف
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InputField 
                  label="اسم الموظف الكامل" 
                  required 
                  value={formData.employeeName} 
                  onChange={(v) => setFormData({...formData, employeeName: v})} 
                  className="lg:col-span-2" 
                />
                <InputField 
                  label="رقم الهوية / الإقامة" 
                  required 
                  value={formData.nationalId} 
                  onChange={(v) => setFormData({...formData, nationalId: v})} 
                />
                <InputField 
                  label="الجنسية" 
                  value={formData.nationality} 
                  onChange={(v) => setFormData({...formData, nationality: v})} 
                />
                <InputField 
                  label="المسمى الوظيفي" 
                  required 
                  value={formData.jobTitle} 
                  onChange={(v) => setFormData({...formData, jobTitle: v})} 
                />
                <InputField 
                  label="رقم التأمينات (GOSI)" 
                  value={formData.gosiNumber} 
                  onChange={(v) => setFormData({...formData, gosiNumber: v})} 
                />
              </div>
            </div>

            {/* Contract Logistics Section */}
            <div className="space-y-6">
              <h4 className="font-bold text-slate-800 flex items-center gap-2 border-r-4 border-indigo-500 pr-3">
                <Briefcase size={20} className="text-indigo-600" /> 
                تفاصيل التعاقد
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InputField label="رقم العقد المرجعي" value={formData.contractNumber} onChange={(v) => setFormData({...formData, contractNumber: v})} />
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 block px-1">نوع العقد</label>
                  <select 
                    value={formData.contractType || 'محدد المدة'}
                    onChange={(e) => setFormData({...formData, contractType: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 text-sm font-medium"
                  >
                    <option value="محدد المدة">محدد المدة</option>
                    <option value="غير محدد المدة">غير محدد المدة</option>
                  </select>
                </div>

                <InputField label="موقع العمل / الفرع" value={formData.workLocation} onChange={(v) => setFormData({...formData, workLocation: v})} />
                
                <InputField 
                  label="تاريخ بداية العقد" 
                  required 
                  type="date" 
                  value={formData.startDate} 
                  onChange={(v) => setFormData({...formData, startDate: v})} 
                />
                
                <InputField 
                  label="تاريخ نهاية العقد" 
                  required 
                  type="date" 
                  value={formData.endDate} 
                  onChange={(v) => setFormData({...formData, endDate: v})} 
                />

                <div className="relative">
                  <InputField 
                    label="مدة التجربة (بالأيام)" 
                    type="number" 
                    value={formData.probationPeriod?.toString()} 
                    onChange={(v) => setFormData({...formData, probationPeriod: Number(v)})} 
                  />
                  <Clock size={16} className="absolute left-3 bottom-3 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Salary Section */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                الأجور والبدلات (ر.س)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <InputField label="الراتب الأساسي" type="number" value={formData.basicSalary?.toString()} onChange={(v) => setFormData({...formData, basicSalary: Number(v)})} />
                <InputField label="بدل السكن" type="number" value={formData.housingAllowance?.toString()} onChange={(v) => setFormData({...formData, housingAllowance: Number(v)})} />
                <InputField label="بدل النقل" type="number" value={formData.transportAllowance?.toString()} onChange={(v) => setFormData({...formData, transportAllowance: Number(v)})} />
                <InputField label="بدلات أخرى" type="number" value={formData.otherAllowances?.toString()} onChange={(v) => setFormData({...formData, otherAllowances: Number(v)})} />
              </div>
            </div>

            <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-100">
              <button 
                type="button" 
                onClick={() => setStep(1)} 
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold transition-all"
              >
                إلغاء التغييرات
              </button>
              <button 
                type="submit" 
                className="px-10 py-3 rounded-xl bg-emerald-600 text-white font-black hover:bg-emerald-700 shadow-xl shadow-emerald-900/10 flex items-center gap-2 transition-all active:scale-95"
              >
                <Save size={20} /> اعتماد وحفظ العقد
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

const InputField: React.FC<{ 
  label: string; 
  value?: string; 
  onChange: (val: string) => void;
  type?: string;
  className?: string;
  required?: boolean;
}> = ({ label, value, onChange, type = "text", className = "", required = false }) => (
  <div className={`space-y-1.5 ${className}`}>
    <label className="text-xs font-bold text-slate-500 block px-1 flex items-center gap-1">
      {label}
      {required && <span className="text-rose-500">*</span>}
    </label>
    <input 
      type={type} 
      required={required}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 transition-all text-sm font-medium placeholder:text-slate-300"
      placeholder={`أدخل ${label}`}
    />
  </div>
);

export default ContractRegistration;
