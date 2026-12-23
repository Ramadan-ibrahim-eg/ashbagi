// ===== استيراد الموديولات المطلوبة =====
import { loadChemicalDictionary } from '../services/dataLoader.js';

// ===== دوال التنسيق الأساسية =====

/**
 * تنسيق الفقرة مع مسافات بادئة
 */
export function formatParagraph(text, indent = 0) {
    if (!text) return '';
    const spaces = '  '.repeat(indent);
    return spaces + text.replace(/\n/g, '\n' + spaces);
}

/**
 * تنسيق النقاط النقطية
 */
export function formatBullets(text) {
    if (!text) return '';
    
    if (typeof text === 'string') {
        // تقسيم النص عند النقاط والفاصلة
        const points = text.split(/[.,;]/).filter(p => p.trim().length > 0);
        if (points.length > 1) {
            return points.map((point, i) => `  ${i + 1}. ${point.trim()}`).join('\n');
        }
    }
    
    return `  • ${text}`;
}

/**
 * تقليم النص مع إضافة "..." إذا كان طويلاً
 */
export function truncateText(text, maxLength = 100) {
    if (!text || typeof text !== 'string') return '';
    
    if (text.length <= maxLength) return text;
    
    // البحث عن آخر مسافة قبل الحد الأقصى
    const truncated = text.substring(0, maxLength);
    const lastSpace = truncated.lastIndexOf(' ');
    
    if (lastSpace > 0) {
        return text.substring(0, lastSpace) + '...';
    }
    
    return truncated + '...';
}

/**
 * تنظيف النص من المسافات الزائدة والأسطر الفارغة
 */
export function cleanText(text) {
    if (!text || typeof text !== 'string') return '';
    
    return text
        .replace(/\r\n/g, '\n')           // توحيد نهايات الأسطر
        .replace(/\n\s*\n\s*\n/g, '\n\n') // إزالة الأسطر الفارغة المتتالية
        .replace(/[ \t]+/g, ' ')          // إزالة المسافات الزائدة
        .trim();
}

// ===== دوال معالجة المركبات الكيميائية =====

/**
 * معالجة المركبات الكيميائية (النسخة الرئيسية)
 */
export async function processChemicalCompounds(compounds) {
    try {
        if (!Array.isArray(compounds) || compounds.length === 0) {
            return "";
        }
        
        // استخدام dataLoader لتحميل القاموس
        const CHEMICAL_DICT = await loadChemicalDictionary();
        
        let chemistrySection = "🧪 *المركبات الكيميائية:*\n";
        
        compounds.forEach((compound, index) => {
            const compoundTrimmed = compound.trim();
            let foundData = null;
            let dictKeyFound = null;
            
            // البحث بالتطابق التام (دون حساسية لحالة الأحرف)
            for (const [dictKey, dictData] of Object.entries(CHEMICAL_DICT)) {
                if (compoundTrimmed.toLowerCase() === dictKey.toLowerCase()) {
                    foundData = dictData;
                    dictKeyFound = dictKey;
                    break;
                }
            }
            
            chemistrySection += `${index + 1}. `;
            
            if (foundData && dictKeyFound) {
                const arabicName = foundData.ar ? foundData.ar.trim() : "";
                const englishName = dictKeyFound;
                
                if (arabicName !== "") {
                    chemistrySection += `**${arabicName}** \`(${englishName})\``;
                } else {
                    chemistrySection += `\`${englishName}\``;
                }
                
                if (foundData.explanation) {
                    chemistrySection += `\n   📝 ${foundData.explanation}`;
                }
            } else {
                chemistrySection += `\`${compoundTrimmed}\``;
            }
            
            if (index < compounds.length - 1) {
                chemistrySection += "\n\n";
            }
        });
        
        return chemistrySection.trim();
        
    } catch (error) {
        console.error("❌ خطأ في processChemicalCompounds:", error);
        return "";
    }
}

/**
 * نسخة مبسطة من معالجة المركبات (بدون شرح)
 */
export async function processChemicalCompoundsSimple(compounds) {
    try {
        if (!Array.isArray(compounds) || compounds.length === 0) {
            return "";
        }
        
        const CHEMICAL_DICT = await loadChemicalDictionary();
        
        let chemistrySection = "🧪 *المركبات:*\n";
        
        compounds.forEach((compound, index) => {
            const compoundTrimmed = compound.trim();
            let foundData = null;
            
            for (const [dictKey, dictData] of Object.entries(CHEMICAL_DICT)) {
                if (compoundTrimmed.toLowerCase() === dictKey.toLowerCase()) {
                    foundData = dictData;
                    break;
                }
            }
            
            chemistrySection += `${index + 1}. `;
            
            if (foundData && foundData.ar) {
                chemistrySection += `**${foundData.ar.trim()}**`;
            } else {
                chemistrySection += `\`${compoundTrimmed}\``;
            }
            
            if (index < compounds.length - 1) {
                chemistrySection += "\n";
            }
        });
        
        return chemistrySection.trim();
        
    } catch (error) {
        console.error("❌ خطأ في processChemicalCompoundsSimple:", error);
        return "";
    }
}

// ===== دوال تنسيق خاصة بالأعشاب =====

/**
 * تنسيق قائمة الأعشاب كمراجع سريعة
 */
export function formatHerbsList(herbs, maxItems = 10) {
    if (!Array.isArray(herbs) || herbs.length === 0) {
        return "📭 لا توجد أعشاب في القائمة";
    }
    
    let text = `📚 *قائمة الأعشاب (${herbs.length})*\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    const displayHerbs = herbs.slice(0, maxItems);
    
    displayHerbs.forEach((herb, index) => {
        const name = herb.arabic_name || herb.latin_name || "غير مسمى";
        text += `${index + 1}. **${name}**\n`;
        
        if (herb.latin_name && herb.latin_name !== name) {
            text += `   _${herb.latin_name}_\n`;
        }
        
        if (herb.traditional_use) {
            const shortUse = truncateText(herb.traditional_use, 60);
            text += `   💡 ${shortUse}\n`;
        }
        
        text += "\n";
    });
    
    if (herbs.length > maxItems) {
        text += `\n... و ${herbs.length - maxItems} أعشاب أخرى`;
    }
    
    return text.trim();
}

/**
 * تنسيق معلومات العشبة كبطاقة سريعة
 */
export function formatHerbCard(herb) {
    if (!herb || typeof herb !== 'object') {
        return "⚠️ بيانات غير متوفرة";
    }
    
    const name = herb.arabic_name || "عشبة غير مسماة";
    const latin = herb.latin_name ? `(${herb.latin_name})` : "";
    
    let card = `🌿 **${name}** ${latin}\n`;
    card += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    
    if (herb.family) {
        card += `🌱 *الفصيلة:* ${herb.family}\n`;
    }
    
    if (herb.traditional_use) {
        const shortUse = truncateText(herb.traditional_use, 80);
        card += `💡 *الاستخدام:* ${shortUse}\n`;
    }
    
    if (herb.dosage) {
        const shortDosage = truncateText(herb.dosage, 50);
        card += `💊 *الجرعة:* ${shortDosage}\n`;
    }
    
    if (herb.main_compounds && Array.isArray(herb.main_compounds)) {
        const compounds = herb.main_compounds.slice(0, 3);
        card += `🧪 *مركبات:* ${compounds.map(c => `\`${c}\``).join(', ')}`;
        if (herb.main_compounds.length > 3) {
            card += ` ... +${herb.main_compounds.length - 3}`;
        }
        card += `\n`;
    }
    
    card += `\n📝 اكتب اسم العشبة كاملاً للمزيد من التفاصيل`;
    
    return card;
}

/**
 * إنشاء فاصل مرئي للمحادثة
 */
export function createSeparator(length = 30, char = "─") {
    return char.repeat(length);
}

/**
 * تنسيق الوقت العربي
 */
export function formatArabicTime(date = new Date()) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    
    const arabicHours = hours.toString().replace(/\d/g, d => 
        ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"][d]
    );
    
    const arabicMinutes = minutes.toString().replace(/\d/g, d => 
        ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"][d]
    );
    
    const period = hours < 12 ? "ص" : "م";
    
    return `${arabicHours}:${arabicMinutes} ${period}`;
}

// ===== دوال التحقق والتنظيف =====

/**
 * التحقق من صحة النص قبل إرساله
 */
export function validateTextForTelegram(text) {
    if (!text || typeof text !== 'string') return false;
    
    // التحقق من الطول (حد تيليجرام: 4096 حرف)
    if (text.length > 4000) {
        console.warn("⚠️ النص طويل جداً لتيليجرام:", text.length);
        return false;
    }
    
    // التحقق من الأحرف غير المدعومة
    const invalidChars = text.match(/[\x00-\x08\x0B\x0C\x0E-\x1F]/);
    if (invalidChars) {
        console.warn("⚠️ النص يحتوي على أحرف غير مدعومة");
        return false;
    }
    
    return true;
}

/**
 * إزالة علامات التنسيق الزائدة
 */
export function stripExcessFormatting(text) {
    if (!text || typeof text !== 'string') return text;
    
    return text
        .replace(/\*\*\*/g, '**')  // *** → **
        .replace(/__/g, '_')       // __ → _
        .replace(/```/g, '`')      // ``` → `
        .replace(/(\*|\_|`){3,}/g, '$1$1'); // أكثر من 2 → 2
}

// ===== تصدير ككائن واحد (اختياري) =====
export default {
    formatParagraph,
    formatBullets,
    truncateText,
    cleanText,
    processChemicalCompounds,
    processChemicalCompoundsSimple,
    formatHerbsList,
    formatHerbCard,
    createSeparator,
    formatArabicTime,
    validateTextForTelegram,
    stripExcessFormatting
};
