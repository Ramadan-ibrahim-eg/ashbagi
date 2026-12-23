// ===== استيراد الموديولات المطلوبة =====
import { sendMessage } from '../utils/telegram.js';
import { searchHerbs } from '../utils/search.js';
import { formatHerbSimple } from './herbFormatter.js';
import { setSearchCache, getSearchCache } from '../services/cache.js';
import { loadHerbsData } from '../services/dataLoader.js';

// ===== دوال معالجة البحث =====

/**
 * معالجة البحث المباشر عن الأعشاب
 */
export async function handleSearch(botToken, chatId, query) {
    try {
        // تحميل بيانات الأعشاب
        const herbsData = loadHerbsData();
        
        if (!herbsData || Object.keys(herbsData).length === 0) {
            await sendMessage(botToken, chatId, 
                "⚠️ قاعدة البيانات غير متوفرة حاليًا. يرجى المحاولة لاحقاً.");
            return null;
        }
        
        // إجراء البحث
        const results = searchHerbs(query, herbsData);
        
        if (results.length === 0) {
            const notFoundMsg = 
                `🔍 *"${query}"*\n\n` +
                `لم أجد نتائج مطابقة.\n\n` +
                `💡 *نصائح للبحث:*\n` +
                `• تحقق من كتابة الاسم بشكل صحيح\n` +
                `• جرب الاسم العربي أو اللاتيني\n` +
                `• ابحث باسم الفصيلة النباتية\n` +
                `• جرب اسم المركب الكيميائي`;
            
            await sendMessage(botToken, chatId, notFoundMsg);
            return null;
        }
        
        return results;
        
    } catch (error) {
        console.error("❌ خطأ في handleSearch:", error);
        await sendMessage(botToken, chatId, 
            "⚠️ حدث خطأ في البحث. يرجى المحاولة مرة أخرى.");
        return null;
    }
}

/**
 * إظهار نتائج البحث كنص منظم
 */
export async function showSearchResultsText(botToken, chatId, query, results) {
    try {
        // تخزين النتائج في الكاش
        setSearchCache(chatId, query, results);
        
        let text = `🔍 *"${query}"*\n`;
        text += `📊 ${results.length} نتيجة\n`;
        text += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;
        
        if (results.length === 0) {
            text += `⚠️ لا توجد نتائج`;
        } else {
            // عرض النتائج كقائمة مرقمة
            results.forEach((result, index) => {
                const herbName = result.name || result.key || "غير معروف";
                text += `${index + 1}️⃣  \`${herbName}\`\n`;
            });
            
            text += `\n━━━━━━━━━━━━━━━━━━━━━━\n`;
            text += `📝 *انسخ:* اضغط على الاسم\n`;
            text += `📄 *عرض كامل:* `;
            
            // إنشاء أوامر /get للنتائج
            const commands = [];
            const maxResults = Math.min(results.length, 10); // حد أقصى 10 نتائج
            
            for (let i = 1; i <= maxResults; i++) {
                commands.push(`/get${i}`);
            }
            text += commands.join('  ');
            
            // إذا كانت النتائج أكثر من 10
            if (results.length > 10) {
                text += `\n\n📌 *ملاحظة:* عرض ${maxResults} من ${results.length} نتيجة`;
            }
        }
        
        await sendMessage(botToken, chatId, text);
        
    } catch (error) {
        console.error("❌ خطأ في showSearchResultsText:", error);
        await sendMessage(botToken, chatId, 
            "⚠️ حدث خطأ في عرض النتائج. يرجى البحث مرة أخرى.");
    }
}

/**
 * معالجة أمر /getX (عرض نتيجة محددة)
 */
export async function handleGetCommand(botToken, chatId, command) {
    try {
        const match = command.match(/^\/get(\d+)$/);
        if (!match) return false;
        
        const index = parseInt(match[1]) - 1;
        const cacheData = getSearchCache(chatId);
        
        // التحقق من وجود بيانات البحث في الكاش
        if (!cacheData) {
            await sendMessage(botToken, chatId, 
                "⏰ انتهت صلاحية نتائج البحث. يرجى البحث مرة أخرى.");
            return true;
        }
        
        // التحقق من انتهاء صلاحية الكاش (10 دقائق)
        if (Date.now() - cacheData.timestamp > 10 * 60 * 1000) {
            await sendMessage(botToken, chatId, 
                "⏰ انتهت صلاحية نتائج البحث. يرجى البحث مرة أخرى.");
            return true;
        }
        
        const results = cacheData.results;
        
        // التحقق من صحة الفهرس
        if (index >= 0 && index < results.length) {
            const herb = results[index].data;
            
            // إرسال رسالة "جاري التحميل"
            const loadingMsg = await sendMessage(botToken, chatId, 
                "📥 جاري تحميل معلومات العشبة...");
            
            try {
                // تنسيق وعرض بيانات العشبة
                const herbText = await formatHerbSimple(herb);
                
                // إذا كانت هناك رسالة تحميل، يمكن حذفها
                if (loadingMsg && loadingMsg.ok) {
                    // يمكن حذف رسالة التحميل هنا إذا أردت
                }
                
                await sendMessage(botToken, chatId, herbText);
                
            } catch (formatError) {
                console.error("❌ خطأ في تنسيق العشبة:", formatError);
                await sendMessage(botToken, chatId, 
                    "⚠️ حدث خطأ في عرض بيانات العشبة.");
            }
            
        } else {
            await sendMessage(botToken, chatId, 
                "⚠️ الرقم غير صالح. استخدم رقم من القائمة السابقة.");
        }
        
        return true;
        
    } catch (error) {
        console.error("❌ خطأ في handleGetCommand:", error);
        await sendMessage(botToken, chatId, 
            "⚠️ حدث خطأ في معالجة الأمر. يرجى المحاولة مرة أخرى.");
        return true;
    }
}

/**
 * معالجة البحث السريع (عند ضغط زر)
 */
export async function handleQuickSearch(botToken, chatId, query) {
    try {
        const herbsData = loadHerbsData();
        const results = searchHerbs(query, herbsData);
        
        if (results.length === 1) {
            // إذا كانت هناك نتيجة واحدة، عرضها مباشرة
            const herbText = await formatHerbSimple(results[0].data);
            await sendMessage(botToken, chatId, herbText);
        } else if (results.length > 1) {
            // إذا كانت هناك نتائج متعددة، عرض القائمة
            await showSearchResultsText(botToken, chatId, query, results);
        } else {
            await sendMessage(botToken, chatId, 
                `🔍 لم أجد نتائج لـ "${query}"`);
        }
        
    } catch (error) {
        console.error("❌ خطأ في handleQuickSearch:", error);
        await sendMessage(botToken, chatId, 
            "⚠️ حدث خطأ في البحث السريع.");
    }
}

/**
 * البحث المتقدم (باستخدام معايير متعددة)
 */
export async function handleAdvancedSearch(botToken, chatId, criteria) {
    try {
        // يمكن تطوير هذه الدالة للبحث المتقدم
        await sendMessage(botToken, chatId, 
            "🔍 البحث المتقدم قيد التطوير...\n\n" +
            "💡 جرب البحث البسيط أولاً عن طريق كتابة اسم العشبة.");
        
    } catch (error) {
        console.error("❌ خطأ في handleAdvancedSearch:", error);
    }
}

/**
 * عرض تاريخ البحث الأخير
 */
export async function handleSearchHistory(botToken, chatId) {
    try {
        const cacheData = getSearchCache(chatId);
        
        if (!cacheData) {
            await sendMessage(botToken, chatId, 
                "📭 لا يوجد سجل بحث سابق.");
            return;
        }
        
        const timeDiff = Math.floor((Date.now() - cacheData.timestamp) / 60000); // بالدقائق
        const query = cacheData.query;
        const count = cacheData.results.length;
        
        let historyMsg = `📜 *سجل البحث الأخير*\n\n`;
        historyMsg += `🔍 البحث: "${query}"\n`;
        historyMsg += `📊 النتائج: ${count}\n`;
        historyMsg += `⏰ منذ: ${timeDiff} دقيقة\n\n`;
        
        if (count > 0) {
            historyMsg += `📝 *النتائج:*\n`;
            cacheData.results.slice(0, 5).forEach((result, index) => {
                historyMsg += `${index + 1}. ${result.name}\n`;
            });
            
            if (count > 5) {
                historyMsg += `... و ${count - 5} نتيجة أخرى\n`;
            }
            
            historyMsg += `\n🔁 استخدم /get1 ... /get${Math.min(count, 10)} لعرض النتائج`;
        }
        
        await sendMessage(botToken, chatId, historyMsg);
        
    } catch (error) {
        console.error("❌ خطأ في handleSearchHistory:", error);
    }
}

/**
 * مسح سجل البحث
 */
export async function clearSearchHistory(botToken, chatId) {
    try {
        // سيتم تنفيذ هذه الوظيفة في cache.js
        await sendMessage(botToken, chatId, 
            "🗑️ سيتم مسح سجل البحث قريباً.\n\n" +
            "💡 حاليًا، سجل البحث ينتهي تلقائيًا بعد 10 دقائق.");
        
    } catch (error) {
        console.error("❌ خطأ في clearSearchHistory:", error);
    }
}

/**
 * عرض إحصائيات البحث
 */
export async function showSearchStats(botToken, chatId) {
    try {
        const herbsData = loadHerbsData();
        const totalHerbs = Object.keys(herbsData).length;
        
        let statsMsg = `📊 *إحصائيات قاعدة البيانات*\n\n`;
        statsMsg += `🌿 عدد الأعشاب: ${totalHerbs}\n`;
        statsMsg += `🧪 متوسط المركبات: ${calculateAverageCompounds(herbsData)}\n`;
        statsMsg += `📚 تحتوي على أبحاث: ${countHerbsWithResearch(herbsData)}\n`;
        statsMsg += `⚠️ تحتوي على تحذيرات: ${countHerbsWithWarnings(herbsData)}\n\n`;
        statsMsg += `💡 جرب البحث عن:\n• بابونج\n• زنجبيل\n• نعناع\n• يانسون`;
        
        await sendMessage(botToken, chatId, statsMsg);
        
    } catch (error) {
        console.error("❌ خطأ في showSearchStats:", error);
        await sendMessage(botToken, chatId, 
            "📊 قاعدة البيانات تحتوي على عشرات الأعشاب المدروسة.");
    }
}

// ===== دوال مساعدة داخلية =====

/**
 * حساب متوسط المركبات الكيميائية
 */
function calculateAverageCompounds(herbsData) {
    let totalCompounds = 0;
    let herbsWithCompounds = 0;
    
    Object.values(herbsData).forEach(herb => {
        if (Array.isArray(herb.main_compounds) && herb.main_compounds.length > 0) {
            totalCompounds += herb.main_compounds.length;
            herbsWithCompounds++;
        }
    });
    
    return herbsWithCompounds > 0 ? 
        Math.round(totalCompounds / herbsWithCompounds) : 0;
}

/**
 * عد الأعشاب التي تحتوي على أبحاث
 */
function countHerbsWithResearch(herbsData) {
    return Object.values(herbsData).filter(herb => 
        herb.clinical_finding && 
        (typeof herb.clinical_finding === 'string' || 
         (typeof herb.clinical_finding === 'object' && herb.clinical_finding.result))
    ).length;
}

/**
 * عد الأعشاب التي تحتوي على تحذيرات
 */
function countHerbsWithWarnings(herbsData) {
    return Object.values(herbsData).filter(herb => 
        herb.safety_warning && herb.safety_warning.trim().length > 0
    ).length;
}

// ===== تصدير الدوال =====
export default {
    handleSearch,
    showSearchResultsText,
    handleGetCommand,
    handleQuickSearch,
    handleAdvancedSearch,
    handleSearchHistory,
    clearSearchHistory,
    showSearchStats
};
