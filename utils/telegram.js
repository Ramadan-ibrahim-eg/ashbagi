// ===== دوال التواصل مع تيليجرام =====

/**
 * إرسال رسالة عبر بوت تيليجرام
 */
export async function sendMessage(token, chatId, text, options = {}) {
    try {
        const body = {
            chat_id: chatId,
            text: text,
            parse_mode: "Markdown",
            disable_web_page_preview: true,
            ...options
        };
        
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "User-Agent": "HerbalBot/2.0.0"
            },
            body: JSON.stringify(body)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ خطأ في إرسال الرسالة:`, {
                status: response.status,
                statusText: response.statusText,
                error: errorText,
                chatId: chatId,
                textLength: text.length
            });
            
            // محاولة إرسال بدون Markdown إذا فشلت (خطأ 400)
            if (response.status === 400) {
                return await sendMessageWithoutMarkdown(token, chatId, text, options);
            }
            
            return { ok: false, error: `HTTP ${response.status}: ${response.statusText}` };
        }
        
        const result = await response.json();
        return { ok: true, result };
        
    } catch (error) {
        console.error(`❌ خطأ في sendMessage:`, error.message);
        return { ok: false, error: error.message };
    }
}

/**
 * إرسال رسالة بدون Markdown (للنصوص التي تحتوي على مشاكل في التنسيق)
 */
async function sendMessageWithoutMarkdown(token, chatId, text, options = {}) {
    try {
        // نسخ options بدون parse_mode
        const { parse_mode, ...restOptions } = options;
        
        const body = {
            chat_id: chatId,
            text: cleanTelegramText(text),
            disable_web_page_preview: true,
            ...restOptions  // لا تشمل parse_mode هنا
        };
        
        // لا نضيف parse_mode إطلاقاً
        
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "User-Agent": "HerbalBot/2.0.0"
            },
            body: JSON.stringify(body)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ خطأ في إرسال الرسالة بدون Markdown:`, errorText);
            return { ok: false, error: `HTTP ${response.status}: ${response.statusText}` };
        }
        
        const result = await response.json();
        return { ok: true, result };
        
    } catch (error) {
        console.error(`❌ خطأ في sendMessageWithoutMarkdown:`, error.message);
        return { ok: false, error: error.message };
    }
}

/**
 * تنظيف النص لمشاكل تيليجرام
 */
function cleanTelegramText(text) {
    if (!text || typeof text !== 'string') return text;
    
    return text
        .replace(/\*\*/g, '')      // إزالة **
        .replace(/\_\_/g, '')      // إزالة __
        .replace(/\`\`\`/g, '')    // إزالة ```
        .replace(/\[/g, '(')       // استبدال [ بـ (
        .replace(/\]/g, ')')       // استبدال ] بـ )
        .replace(/\(/g, '[')       // استبدال ( بـ [
        .replace(/\)/g, ']')       // استبدال ) بـ ]
        .replace(/\*/g, '•')       // استبدال * بـ •
        .replace(/\_/g, '')        // إزالة _
        .replace(/\`/g, '"');      // استبدال ` بـ "
}

/**
 * الرد على استعلام الكال باك
 */
export async function answerCallbackQuery(token, callbackQueryId, text = "تمت المعالجة") {
    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                callback_query_id: callbackQueryId,
                text: text,
                show_alert: false
            })
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ خطأ في answerCallbackQuery:`, {
                status: response.status,
                statusText: response.statusText,
                error: errorText
            });
        }
        
        return response.ok;
        
    } catch (error) {
        console.error(`❌ خطأ في answerCallbackQuery:`, error.message);
        return false;
    }
}

/**
 * تحرير رسالة موجودة
 */
export async function editMessageText(token, chatId, messageId, text, options = {}) {
    try {
        const body = {
            chat_id: chatId,
            message_id: messageId,
            text: text,
            parse_mode: "Markdown",
            disable_web_page_preview: true,
            ...options
        };
        
        const response = await fetch(`https://api.telegram.org/bot${token}/editMessageText`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "User-Agent": "HerbalBot/2.0.0"
            },
            body: JSON.stringify(body)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ خطأ في editMessageText:`, {
                status: response.status,
                statusText: response.statusText,
                error: errorText
            });
            return { ok: false, error: `HTTP ${response.status}` };
        }
        
        const result = await response.json();
        return { ok: true, result };
        
    } catch (error) {
        console.error(`❌ خطأ في editMessageText:`, error.message);
        return { ok: false, error: error.message };
    }
}

/**
 * إرسال رسالة مع أزرار (inline keyboard)
 */
export async function sendMessageWithKeyboard(token, chatId, text, keyboard, options = {}) {
    try {
        const body = {
            chat_id: chatId,
            text: text,
            parse_mode: "Markdown",
            disable_web_page_preview: true,
            reply_markup: keyboard,
            ...options
        };
        
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "User-Agent": "HerbalBot/2.0.0"
            },
            body: JSON.stringify(body)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ خطأ في sendMessageWithKeyboard:`, {
                status: response.status,
                statusText: response.statusText,
                error: errorText
            });
            return { ok: false, error: `HTTP ${response.status}` };
        }
        
        const result = await response.json();
        return { ok: true, result };
        
    } catch (error) {
        console.error(`❌ خطأ في sendMessageWithKeyboard:`, error.message);
        return { ok: false, error: error.message };
    }
}

/**
 * حذف رسالة
 */
export async function deleteMessage(token, chatId, messageId) {
    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/deleteMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                message_id: messageId
            })
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ خطأ في deleteMessage:`, {
                status: response.status,
                statusText: response.statusText,
                error: errorText
            });
            return false;
        }
        
        return true;
        
    } catch (error) {
        console.error(`❌ خطأ في deleteMessage:`, error.message);
        return false;
    }
}

/**
 * إرسال رسالة تحميل (نوعية chat action)
 */
export async function sendChatAction(token, chatId, action = "typing") {
    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/sendChatAction`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                action: action
            })
        });
        
        return response.ok;
        
    } catch (error) {
        console.error(`❌ خطأ في sendChatAction:`, error.message);
        return false;
    }
}

/**
 * الحصول على معلومات الملف الشخصي للبوت
 */
export async function getBotInfo(token) {
    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/getMe`);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const result = await response.json();
        return { ok: true, result };
        
    } catch (error) {
        console.error(`❌ خطأ في getBotInfo:`, error.message);
        return { ok: false, error: error.message };
    }
}

/**
 * إرسال صورة مع تعليق
 */
export async function sendPhoto(token, chatId, photoUrl, caption = "", options = {}) {
    try {
        const body = {
            chat_id: chatId,
            photo: photoUrl,
            caption: caption,
            parse_mode: "Markdown",
            ...options
        };
        
        const response = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "User-Agent": "HerbalBot/2.0.0"
            },
            body: JSON.stringify(body)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ خطأ في sendPhoto:`, {
                status: response.status,
                statusText: response.statusText,
                error: errorText
            });
            return { ok: false, error: `HTTP ${response.status}` };
        }
        
        const result = await response.json();
        return { ok: true, result };
        
    } catch (error) {
        console.error(`❌ خطأ في sendPhoto:`, error.message);
        return { ok: false, error: error.message };
    }
}

/**
 * إنشاء لوحة مفاتيح inline
 */
export function createInlineKeyboard(buttons, columns = 2) {
    const keyboard = [];
    
    for (let i = 0; i < buttons.length; i += columns) {
        const row = buttons.slice(i, i + columns);
        keyboard.push(row);
    }
    
    return {
        inline_keyboard: keyboard
    };
}

/**
 * إنشاء لوحة مفاتيح reply
 */
export function createReplyKeyboard(buttons, resize = true, oneTime = false) {
    const keyboard = [];
    
    for (let i = 0; i < buttons.length; i += 2) {
        const row = buttons.slice(i, i + 2).map(text => ({ text }));
        keyboard.push(row);
    }
    
    return {
        keyboard: keyboard,
        resize_keyboard: resize,
        one_time_keyboard: oneTime
    };
}

/**
 * إخفاء لوحة المفاتيح
 */
export function removeKeyboard(selective = false) {
    return {
        remove_keyboard: true,
        selective: selective
    };
}

/**
 * التحقق من صحة token البوت
 */
export async function validateBotToken(token) {
    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/getMe`);
        return response.ok;
    } catch (error) {
        return false;
    }
}

/**
 * معالجة أخطاء تيليجرام الشائعة
 */
export function handleTelegramError(error, chatId = null) {
    const errorMsg = error.message || error.toString();
    
    console.error(`❌ خطأ تيليجرام${chatId ? ` للمستخدم ${chatId}` : ''}:`, errorMsg);
    
    // رموز الأخطاء الشائعة
    const commonErrors = {
        "400": "طلب غير صالح - تحقق من تنسيق الرسالة",
        "401": "توكن غير صالح",
        "403": "البوت محظور من قبل المستخدم",
        "404": "المستخدم غير موجود",
        "429": "تجاوز الحد المسموح - انتظر قليلاً",
        "502": "خطأ في اتصال تيليجرام",
    };
    
    for (const [code, message] of Object.entries(commonErrors)) {
        if (errorMsg.includes(code)) {
            return message;
        }
    }
    
    return "حدث خطأ في التواصل مع تيليجرام";
}

// ===== تصدير ككامل =====
export default {
    sendMessage,
    answerCallbackQuery,
    editMessageText,
    sendMessageWithKeyboard,
    deleteMessage,
    sendChatAction,
    getBotInfo,
    sendPhoto,
    createInlineKeyboard,
    createReplyKeyboard,
    removeKeyboard,
    validateBotToken,
    handleTelegramError
};
