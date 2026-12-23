// ===== استيراد الموديولات المطلوبة =====
import { CHANNEL, GROUP } from '../config.js';
import { sendMessage } from '../utils/telegram.js';
import { 
    setTimeSettingState, 
    getTimeSettingState, 
    deleteTimeSettingState,
    clearUserCache 
} from '../services/cache.js';
import { 
    addUserToOffsetGroup, 
    removeUserFromAllGroups,
    getUserTimeOffset 
} from '../utils/time.js';

// ===== دوال معالجة الأوامر =====

/**
 * معالجة أمر /start
 */
export async function handleStartCommand(botToken, chatId, herbsDataKV) {
    try {
        const welcome = await herbsDataKV.get("MSG_START") || 
            `أهلاً بك في العشبجي! 🌿\n\n🔍 اكتب اسم أي عشبة للبحث عنها.\n\n📢 قنواتنا:\n${CHANNEL}\n${GROUP}`;
        await sendMessage(botToken, chatId, welcome);
    } catch (error) {
        console.error("❌ خطأ في handleStartCommand:", error);
        await sendMessage(botToken, chatId, "🚀 أهلاً بك! اكتب اسم عشبة للبحث.");
    }
}

/**
 * معالجة أمر /help
 */
export async function handleHelpCommand(botToken, chatId, herbsDataKV) {
    try {
        const helpText = await herbsDataKV.get("MSG_HELP") || 
            `🎯 *أوامر البوت:*\n/start - بدء استخدام البوت\n/help - عرض هذه المساعدة\n/settime - ضبط الوقت للرسائل اليومية\n/removetime - إوقف الرسائل اليومية\n/shutoff - حذف كل بياناتك من البوت\n\n🔍 *كيفية البحث:*\n- اكتب اسم العشبة مباشرة\n- اكتب الاسم العربي أو اللاتيني\n- اكتب الاسم البديل\n\n📢 *القنوات:*\n${CHANNEL}\n${GROUP}`;
        await sendMessage(botToken, chatId, helpText);
    } catch (error) {
        console.error("❌ خطأ في handleHelpCommand:", error);
        await sendMessage(botToken, chatId, "❓ استخدم /start للبدء أو اكتب اسم عشبة للبحث.");
    }
}

/**
 * معالجة أمر /settime
 */
export async function handleSetTimeCommand(botToken, chatId, herbsDataKV) {
    try {
        const existingOffset = await getUserTimeOffset(chatId, herbsDataKV);
        
        if (existingOffset !== null) {
            const alreadySetMsg = await herbsDataKV.get("MSG_TIME_ALREADY_SET") || 
                `⏰ لقد قمت بضبط الوقت مسبقاً.\n` +
                `استخدم /removetime لإلغاء الاشتراك في الرسائل المجدولة.`;
            await sendMessage(botToken, chatId, alreadySetMsg);
            return;
        }
        
        setTimeSettingState(chatId, {
            step: 'waiting_for_hour',
            timestamp: Date.now()
        });
        
        const message = await herbsDataKV.get("MSG_SETTIME_PROMPT") || 
            `🕒 لضبط ساعتك، أرسل رقم الساعة الحالي (0-23).\n` +
            `مثال: 14 للساعة 2 مساءً، 9 للساعة 9 صباحاً.\n\n` +
            `⚠️ **ملاحظة:** هذا الإعداد لمرة واحدة فقط.`;
        
        await sendMessage(botToken, chatId, message);
    } catch (error) {
        console.error("❌ خطأ في handleSetTimeCommand:", error);
        await sendMessage(botToken, chatId, "⚠️ حدث خطأ في معالجة الأمر. حاول مرة أخرى.");
    }
}

/**
 * معالجة إدخال الوقت
 */
export async function handleTimeInput(botToken, chatId, hourInput, herbsDataKV) {
    try {
        const userState = getTimeSettingState(chatId);
        if (!userState || userState.step !== 'waiting_for_hour') {
            return;
        }
        
        // التحقق من انتهاء المهلة (5 دقائق)
        if (Date.now() - userState.timestamp > 5 * 60 * 1000) {
            deleteTimeSettingState(chatId);
            await sendMessage(botToken, chatId, "⏰ انتهت مهلة الإعداد. استخدم /settime للبدء من جديد.");
            return;
        }
        
        deleteTimeSettingState(chatId);
        
        const hour = parseInt(hourInput);
        if (isNaN(hour) || hour < 0 || hour > 23) {
            const invalidHourMsg = await herbsDataKV.get("MSG_INVALID_HOUR") || 
                `❌ الرقم غير صالح. يرجى إرسال رقم بين 0 و 23 فقط.\n` +
                `استخدم /settime للمحاولة مرة أخرى.`;
            await sendMessage(botToken, chatId, invalidHourMsg);
            return;
        }
        
        const result = await addUserToOffsetGroup(chatId, hour, herbsDataKV);
        
        if (result.success) {
            let successMsg = await herbsDataKV.get("MSG_SETTIME_SUCCESS");
            if (!successMsg) {
                const offsetText = result.offset >= 0 ? `+${result.offset}` : `${result.offset}`;
                successMsg = `✅ **تم ضبط إعداداتك بنجاح!**\n\n` +
                    `⏰ فارق التوقيت: ${offsetText} ساعة عن القاهرة\n\n` +
                    `📨 ستتلقى 3 رسائل يومية تحتوي على نصائح عشبية في الأوقات:\n` +
                    `• 7 صباحاً • 2 ظهراً • 10 مساءً\n\n` +
                    `🔕 استخدم /removetime لإلغاء الاشتراك.`;
            } else {
                successMsg = successMsg.replace(/{offset}/g, result.offset >= 0 ? `+${result.offset}` : `${result.offset}`);
            }
            
            await sendMessage(botToken, chatId, successMsg);
        } else {
            const timeErrorMsg = await herbsDataKV.get("MSG_TIME_ERROR") ||
                `❌ حدث خطأ في حفظ الإعدادات.\n` +
                `يرجى المحاولة مرة أخرى لاحقاً.`;
            await sendMessage(botToken, chatId, timeErrorMsg);
        }
    } catch (error) {
        console.error("❌ خطأ في handleTimeInput:", error);
        await sendMessage(botToken, chatId, "⚠️ حدث خطأ في معالجة الوقت. حاول مرة أخرى.");
    }
}

/**
 * معالجة أمر /removetime
 */
export async function handleRemoveTimeCommand(botToken, chatId, herbsDataKV) {
    try {
        const removed = await removeUserFromAllGroups(chatId, herbsDataKV);
        
        if (removed) {
            const successMsg = await herbsDataKV.get("MSG_REMOVETIME_SUCCESS") ||
                `🔕 **تم إيقاف الرسائل المجدولة.**\n\n` +
                `لن تتلقى بعد الآن النصائح العشبية اليومية.\n\n` +
                `💡 يمكنك إعادة تفعيلها في أي وقت باستخدام /settime`;
            
            await sendMessage(botToken, chatId, successMsg);
        } else {
            const notSubscribedMsg = await herbsDataKV.get("MSG_NOT_SUBSCRIBED") ||
                `ℹ️ **لم تكن مشتركاً في الرسائل المجدولة.**\n\n` +
                `استخدم /settime لتفعيل النصائح اليومية.`;
            
            await sendMessage(botToken, chatId, notSubscribedMsg);
        }
    } catch (error) {
        console.error("❌ خطأ في handleRemoveTimeCommand:", error);
        await sendMessage(botToken, chatId, "⚠️ حدث خطأ في إلغاء الاشتراك. حاول مرة أخرى.");
    }
}

/**
 * معالجة أمر /shutoff
 */
export async function handleShutoffCommand(botToken, chatId, herbsDataKV) {
    try {
        let deletedCount = 0;
        
        // حذف من قائمة الموافقة
        const consentList = await herbsDataKV.get("consent_list", "json") || [];
        const consentIndex = consentList.indexOf(chatId);
        if (consentIndex !== -1) {
            consentList.splice(consentIndex, 1);
            await herbsDataKV.put("consent_list", JSON.stringify(consentList));
            deletedCount++;
        }
        
        // حذف من مجموعات الوقت
        const removed = await removeUserFromAllGroups(chatId, herbsDataKV);
        if (removed) deletedCount++;
        
        // حذف من الكاش
        clearUserCache(chatId);
        
        const shutoffMsg = await herbsDataKV.get("MSG_SHUTOFF_SUCCESS") ||
            `🗑️ **تم حذف بياناتك بنجاح!**\n\n` +
            `✅ تم حذف:\n` +
            `• موافقتك على الشروط\n` +
            `• إعدادات الوقت والرسائل المجدولة\n` +
            `• سجل البحث المؤقت\n\n` +
            `💡 يمكنك البدء من جديد باستخدام /start`;
        
        await sendMessage(botToken, chatId, shutoffMsg);
        
    } catch (error) {
        console.error("❌ خطأ في handleShutoffCommand:", error);
        const errorMsg = await herbsDataKV.get("MSG_SHUTOFF_ERROR") ||
            `❌ حدث خطأ في حذف البيانات.\n` +
            `يرجى المحاولة مرة أخرى لاحقاً.`;
        await sendMessage(botToken, chatId, errorMsg);
    }
}

/**
 * معالجة النص الافتراضي (عند عدم وجود أمر)
 */
export async function handleDefaultMessage(botToken, chatId, herbsDataKV) {
    try {
        const welcomeMsg = await herbsDataKV.get("MSG_WELCOME") ||
            "👋 أهلاً! اكتب اسم عشبة للبحث عنها، أو استخدم /help للمساعدة.";
        await sendMessage(botToken, chatId, welcomeMsg);
    } catch (error) {
        console.error("❌ خطأ في handleDefaultMessage:", error);
    }
}

/**
 * معالجة رسالة الترحيب الأولى (عند بدء محادثة جديدة)
 */
export async function handleFirstWelcome(botToken, chatId, herbsDataKV) {
    try {
        const firstWelcome = await herbsDataKV.get("MSG_FIRST_WELCOME") ||
            `🎉 أهلاً وسهلاً بك!\n\n` +
            `أنا بوت الأعشاب، أساعدك في التعرف على:\n` +
            `• خصائص الأعشاب وفوائدها\n` +
            `• التركيبات الكيميائية\n` +
            `• الاستخدامات الآمنة\n` +
            `• الدراسات العلمية\n\n` +
            `🔍 ابدأ بالبحث عن عشبة، أو /help للمساعدة.`;
        
        await sendMessage(botToken, chatId, firstWelcome);
    } catch (error) {
        console.error("❌ خطأ في handleFirstWelcome:", error);
    }
}

/**
 * معالجة أمر /about (عن البوت)
 */
export async function handleAboutCommand(botToken, chatId, herbsDataKV) {
    try {
        const aboutMsg = await herbsDataKV.get("MSG_ABOUT") ||
            `*🌿 عن بوت الأعشاب*\n\n` +
            `مشروع مفتوح المصدر يهدف إلى نشر المعرفة العلمية الموثقة عن الأعشاب والطب الطبيعي.\n\n` +
            `*المميزات:*\n` +
            `• قاعدة بيانات شاملة\n` +
            `• معلومات علمية موثقة\n` +
            `• تركيبات كيميائية مفصلة\n` +
            `• نصائح يومية مجدولة\n\n` +
            `*القنوات الرسمية:*\n${CHANNEL}\n${GROUP}\n\n` +
            `⚠️ *تذكير:* المعلومات للأغراض التعليمية فقط.`;
        
        await sendMessage(botToken, chatId, aboutMsg);
    } catch (error) {
        console.error("❌ خطأ في handleAboutCommand:", error);
        await sendMessage(botToken, chatId, "🌿 بوت الأعشاب - معلومات علمية موثقة عن الطب الطبيعي.");
    }
}

/**
 * معالجة أمر غير معروف
 */
export async function handleUnknownCommand(botToken, chatId, command) {
    try {
        const unknownMsg = `🤔 الأمر \`${command}\` غير معروف.\n\n` +
            `📌 الأوامر المتاحة:\n` +
            `/start - بدء الاستخدام\n` +
            `/help - المساعدة\n` +
            `/settime - ضبط الوقت\n` +
            `/removetime - إيقاف الرسائل\n` +
            `/shutoff - حذف البيانات\n\n` +
            `🔍 أو اكتب اسم عشبة مباشرة للبحث.`;
        
        await sendMessage(botToken, chatId, unknownMsg);
    } catch (error) {
        console.error("❌ خطأ في handleUnknownCommand:", error);
    }
}

/**
 * معالجة رسالة فارغة
 */
export async function handleEmptyMessage(botToken, chatId) {
    try {
        await sendMessage(botToken, chatId, 
            "📝 يبدو أن الرسالة فارغة. اكتب اسم عشبة للبحث، أو /help للمساعدة.");
    } catch (error) {
        console.error("❌ خطأ في handleEmptyMessage:", error);
    }
}

/**
 * معالجة طلب المساعدة الإضافية
 */
export async function handleMoreHelp(botToken, chatId, herbsDataKV) {
    try {
        const moreHelp = await herbsDataKV.get("MSG_MORE_HELP") ||
            `*💡 نصائح للبحث الفعال:*\n\n` +
            `1. اكتب الاسم العربي للعشبة\n` +
            `2. يمكنك استخدام الاسم اللاتيني\n` +
            `3. جرب الأسماء البديلة\n` +
            `4. البحث بالمركبات الكيميائية\n` +
            `5. البحث بالفصيلة النباتية\n\n` +
            `*مثال:*\n` +
            `• "نعناع"\n` +
            `• "Mentha"\n` +
            `• "منثول"\n` +
            `• "Lamiaceae"\n\n` +
            `🔍 جرب الآن!`;
        
        await sendMessage(botToken, chatId, moreHelp);
    } catch (error) {
        console.error("❌ خطأ في handleMoreHelp:", error);
    }
}
