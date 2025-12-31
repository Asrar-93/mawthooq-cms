
import { GoogleGenAI, Type } from "@google/genai";
import { Contract } from "../types";

// إعداد عميل Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * وظيفة مساعدة لتحويل الملف إلى Base64
 */
const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: await base64EncodedDataPromise as string,
      mimeType: file.type,
    },
  };
};

/**
 * استخراج البيانات من عقد قوى PDF باستخدام Gemini 3 Flash
 * تم تحديث المحرك ليركز على الحقول الأربعة الجديدة المطلوبة بدقة
 */
export const extractDataFromQiwaPDF = async (file: File): Promise<Partial<Contract>> => {
  const pdfPart = await fileToGenerativePart(file);
  
  const prompt = `
    أنت خبير موارد بشرية متخصص في الأنظمة السعودية (قوى، التأمينات، مكتب العمل). 
    قم بتحليل عقد العمل المرفق واستخرج المعلومات بدقة متناهية، خاصة الحقول التالية:
    1. رقم الهوية الوطنية أو الإقامة (National ID)
    2. الجنسية (Nationality)
    3. المسمى الوظيفي الدقيق (Job Title)
    4. فترة التجربة المذكورة بالأيام (Probation Period) - غالباً 90 يوماً.
    
    بالإضافة إلى:
    - رقم العقد واسم المنشأة.
    - تفاصيل الأجر (أساسي، سكن، نقل).
    - تواريخ البداية والنهاية بصيغة YYYY-MM-DD.

    أريد النتيجة بصيغة JSON فقط.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [pdfPart, { text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            contractNumber: { type: Type.STRING },
            employeeName: { type: Type.STRING },
            nationalId: { type: Type.STRING, description: "رقم الهوية أو الإقامة المكون من 10 أرقام" },
            nationality: { type: Type.STRING },
            jobTitle: { type: Type.STRING },
            contractType: { type: Type.STRING },
            workLocation: { type: Type.STRING },
            gosiNumber: { type: Type.STRING },
            startDate: { type: Type.STRING },
            endDate: { type: Type.STRING },
            basicSalary: { type: Type.NUMBER },
            housingAllowance: { type: Type.NUMBER },
            transportAllowance: { type: Type.NUMBER },
            otherAllowances: { type: Type.NUMBER },
            probationPeriod: { type: Type.NUMBER, description: "عدد أيام فترة التجربة" },
            companyName: { type: Type.STRING },
          },
          required: ["employeeName", "nationalId", "jobTitle", "startDate", "endDate"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Extraction Error:", error);
    throw new Error("فشل استخراج البيانات. يرجى التأكد من أن الملف هو عقد قوى صحيح.");
  }
};

/**
 * توليد تقارير ذكية بناءً على بيانات العقود
 */
export const generateHRReport = async (contracts: Contract[]): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `بناءً على العقود التالية، قدم ملخصاً تنفيذياً للموارد البشرية باللغة العربية للسوق السعودي: ${JSON.stringify(contracts)}`,
  });
  return response.text || "فشل توليد التقرير الذكي";
};
