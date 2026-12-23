// ===== استيراد الموديولات المطلوبة =====
import { formatParagraph, formatBullets, processChemicalCompounds } from '../utils/formatting.js';
import { SEARCH_URLS } from '../config.js';

// ===== دالة تنسيق العشبة الرئيسية =====
/**
 * تنسيق بيانات العشبة بشكل كامل لعرضها في تيليجرام
 * @param {Object} herb - كائن بيانات العشبة
 * @returns {Promise<string>} النص المنسق للعشبة
 */
export async function formatHerbSimple(herb) {
    try {
        // ===== التحقق من صحة البيانات =====
        if (!herb || typeof herb !== 'object') {
            return "⚠️ بيانات العشبة غير متوفرة.";
        }
        
        if (!herb.arabic_name && !herb.latin_name) {
            return "⚠️ بيانات العشبة غير مكتملة.";
        }
        
        const arabicName = herb.arabic_name || "عشبة غير مسماة";
        const latinName = herb.latin_name || "غير متوفر";
        
        // ===== بناء النص المنسق =====
        let text = `*🌿 ${arabicName}*\n`;
        text += `*📚 ${latinName}*\n\n`;
        
        // ──────────────────────────────
        // 1. قسم الأسماء المعروفة
        // ──────────────────────────────
        if (Array.isArray(herb.other_names) && herb.other_names.length > 0) {
            text += `*📛 الأسماء المعروفة:*\n`;
            text += ` ${herb.other_names.join('، ')}\n\n`;
        } else if (typeof herb.other_names === 'string' && herb.other_names.trim()) {
            text += `*📛 الأسماء المعروفة:*\n`;
            text += ` ${herb.other_names}\n\n`;
        }
        
        // ──────────────────────────────
        // 2. الخصائص النباتية
        // ──────────────────────────────
        if (herb.family) {
            text += `*🌱 الخصائص النباتية:*\n`;
            text += ` الفصيلة: ${herb.family}\n\n`;
        }
        
        // ──────────────────────────────
        // 3. الاستخدامات التقليدية
        // ──────────────────────────────
        if (herb.traditional_use) {
            text += `*💡 الاستخدامات التقليدية:*\n`;
            text += `${formatParagraph(herb.traditional_use, 2)}\n`;
            text += `\n`;
        }
        
        // ──────────────────────────────
        // 4. الجرعات الموصى بها
        // ──────────────────────────────
        if (herb.dosage) {
            text += `*💊 الجرعات الموصى بها:*\n`;
            text += `${formatBullets(herb.dosage)}\n\n`;
        }
        
        // ──────────────────────────────
        // 5. تحذيرات السلامة
        // ──────────────────────────────
        if (herb.safety_warning) {
            text += `*⚠️ تحذيرات هامة:*\n`;
            text += `▫️ ${formatParagraph(herb.safety_warning, 1)}\n\n`;
        }
        
        // ──────────────────────────────
        // 6. التركيب الكيميائي العام
        // ──────────────────────────────
        if (herb.chemical_details) {
            text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
            text += `*🧪 التركيب الكيميائي:*\n\n`;
            text += `${formatParagraph(herb.chemical_details, 2)}\n\n`;
        }
        
        // ──────────────────────────────
        // 7. المركبات الكيميائية الرئيسية
        // ──────────────────────────────
        if (Array.isArray(herb.main_compounds) && herb.main_compounds.length > 0) {
            try {
                const chemistrySection = await processChemicalCompounds(herb.main_compounds);
                if (chemistrySection) {
                    text += `${chemistrySection}\n\n`;
                }
            } catch (chemError) {
                console.error("خطأ في معالجة المركبات الكيميائية:", chemError);
                text += `*🧪 المركبات الكيميائية:*\n`;
                herb.main_compounds.forEach((compound, index) => {
                    text += `${index + 1}. \`${compound}\`\n`;
                });
                text += `\n`;
            }
        }
        
        // ──────────────────────────────
        // 8. الأبحاث والدراسات العلمية
        // ──────────────────────────────
        text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        text += `*🔬 الأبحاث والدراسات العلمية:*\n\n`;
        
        if (herb.clinical_finding) {
            if (typeof herb.clinical_finding === 'object') {
                const cf = herb.clinical_finding;
                if (cf.result) {
                    text += `*النتيجة:* ${cf.result}\n`;
                    if (cf.source_url) {
                        text += `*المصدر:* ${cf.source_url}\n`;
                    }
                }
            } else if (typeof herb.clinical_finding === 'string') {
                text += `${formatParagraph(herb.clinical_finding, 2)}\n`;
            }
        } else {
            text += `لا توجد دراسات سريرية مسجلة حاليًا.\n`;
        }
        text += ` `;
        
        // ──────────────────────────────
        // 9. الموانع والاحتياطات
        // ──────────────────────────────
        text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        text += `*⛔ الموانع والاحتياطات:*\n\n`;
        
        if (Array.isArray(herb.contraindications) && herb.contraindications.length > 0) {
            herb.contraindications.forEach((contra, index) => {
                text += `${index + 1}️⃣ ${contra}\n`;
            });
        } else {
            text += `لا توجد موانع محددة مسجلة.\n`;
        }
        text += `\n`;
        
        // ──────────────────────────────
        // 10. روابط البحث العلمي المتقدم
        // ──────────────────────────────
        const psQuery = encodeURIComponent(`${latinName}`);
        text += `*📚 للبحث العلمي المتقدم:*\n`;
        text += `├─ [PubMed](${SEARCH_URLS.pubmed(psQuery)})\n`;
        text += `└─ [Google Scholar](${SEARCH_URLS.scholar(psQuery)})\n\n`;
        
        // ──────────────────────────────
        // 11. ملاحظة هامة (إخلاء مسؤولية)
        // ──────────────────────────────
        text += `══════════════════════════════\n`;
        text += `*🔰 ملاحظة: لا غنى عن استشارة المختص.*\n`;
        text += `*المعلومات للأغراض التعليمية فقط.*`;
        
        // ===== تنظيف النص النهائي =====
        text = text.replace(/\n\s*\n\s*\n/g, '\n\n'); // إزالة الأسطر الفارغة الزائدة
        text = text.trim();
        
        return text;
        
    } catch (error) {
        console.error("❌ خطأ في formatHerbSimple:", error);
        
        // رسالة خطأ منسقة
        let errorMessage = `*⚠️ حدث خطأ في عرض بيانات العشبة*\n\n`;
        errorMessage += `اسم العشبة: ${herb?.arabic_name || 'غير معروف'}\n`;
        errorMessage += `الاسم اللاتيني: ${herb?.latin_name || 'غير معروف'}\n\n`;
        errorMessage += `*يرجى المحاولة مرة أخرى أو تجربة عشبة أخرى.*`;
        
        return errorMessage;
    }
}

/**
 * نسخة مبسطة من تنسيق العشبة (للعرض السريع)
 */
export async function formatHerbPreview(herb) {
    try {
        if (!herb || typeof herb !== 'object') return "⚠️ بيانات غير متوفرة";
        
        const arabicName = herb.arabic_name || "عشبة غير مسماة";
        const latinName = herb.latin_name || "";
        
        let text = `*🌿 ${arabicName}*\n`;
        if (latinName) text += `_${latinName}_\n\n`;
        
        if (herb.traditional_use) {
            const preview = herb.traditional_use.length > 150 
                ? herb.traditional_use.substring(0, 150) + "..."
                : herb.traditional_use;
            text += `*الاستخدام:* ${preview}\n\n`;
        }
        
        if (herb.dosage) {
            text += `*الجرعة:* ${herb.dosage}\n`;
        }
        
        text += `\nاكتب /help للمزيد من الأوامر`;
        
        return text;
    } catch (error) {
        return "⚠️ تعذر عرض المعاينة";
    }
}

/**
 * تحقق من اكتمال بيانات العشبة
 */
export function validateHerbData(herb) {
    const errors = [];
    
    if (!herb) {
        return { valid: false, errors: ["بيانات العشبة فارغة"] };
    }
    
    if (!herb.arabic_name && !herb.latin_name) {
        errors.push("يجب وجود اسم عربي أو لاتيني");
    }
    
    if (!herb.traditional_use) {
        errors.push("يجب تحديد الاستخدامات التقليدية");
    }
    
    return {
        valid: errors.length === 0,
        errors: errors,
        hasChemistry: Array.isArray(herb.main_compounds) && herb.main_compounds.length > 0,
        hasSafety: !!herb.safety_warning,
        hasResearch: !!herb.clinical_finding
    };
}

/**
 * إنشاء ملخص سريع للعشبة
 */
export function createHerbSummary(herb) {
    const summary = {
        name: herb.arabic_name || herb.latin_name || "غير معروف",
        latin: herb.latin_name || "غير متوفر",
        uses: herb.traditional_use ? herb.traditional_use.split(/[.,;]/)[0] : "غير محدد",
        compounds: Array.isArray(herb.main_compounds) ? herb.main_compounds.length : 0,
        warnings: herb.safety_warning ? "يوجد تحذيرات" : "آمن نسبياً"
    };
    
    return summary;
}
