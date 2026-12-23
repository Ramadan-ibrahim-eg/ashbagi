// 📦 services/dataLoader.js

// استيراد البيانات مباشرة من ملفات الـ data
import { herbsData } from '../data/herbs.js';
import { chemicalDictionary } from '../data/chemicals.js';
import { chronoMessages } from '../data/chrono.js';

/**
 * تحميل بيانات الأعشاب
 * هذا المصدر هو المحرك الأساسي لعملية البحث
 */
export function loadHerbsData() {
    try {
        // التأكد من أن البيانات تم استيرادها بنجاح وليست فارغة
        if (herbsData && Object.keys(herbsData).length > 0) {
            console.log(`✅ تم تحميل ${Object.keys(herbsData).length} عشبة بنجاح.`);
            return herbsData;
        }
        
        console.warn("⚠️ بيانات الأعشاب من الملف فارغة، يتم استخدام البيانات الاحتياطية.");
        return getFallbackData(); // دالة احتياطية بسيطة تجدها بالأسفل
    } catch (error) {
        console.error("❌ خطأ فادح في تحميل ملف الأعشاب:", error);
        return null;
    }
}

/**
 * تحميل رسائل الكرونوثيرابي
 */
export function loadChronoData() {
    return chronoMessages || {};
}

/**
 * تحميل قاموس المواد الكيميائية
 */
export function loadChemicalDictionary() {
    return chemicalDictionary || {};
}

/**
 * دالة للتحقق من سلامة النظام (Status Check)
 */
export function getSystemStatus() {
    const herbs = loadHerbsData();
    return {
        status: herbs ? 'Ready' : 'Error',
        herbsCount: herbs ? Object.keys(herbs).length : 0,
        chemicalsCount: Object.keys(chemicalDictionary).length,
        chronoActive: Object.keys(chronoMessages).length > 0
    };
}

/**
 * بيانات احتياطية أساسية لضمان عدم توقف البوت تماماً
 */
function getFallbackData() {
    return {
        "نعناع": {
            "arabic_name": "النعناع",
            "latin_name": "Mentha",
            "traditional_use": "مهدئ للمعدة وطارد للغازات",
            "safety_warning": "آمن بشكل عام"
        }
    };
}
