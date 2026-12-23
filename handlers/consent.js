import { WORKER_URL } from '../config.js';
import { sendMessage } from '../utils/telegram.js';

/**
 * التحقق من موافقة المستخدم
 */
export async function checkConsent(chatId, herbsDataKV) {
    try {
        const consentList = await herbsDataKV.get("consent_list", "json") || [];
        return consentList.includes(chatId);
    } catch (error) {
        return false;
    }
}

/**
 * إضافة المستخدم لقائمة الموافقة
 */
export async function addToConsentList(chatId, herbsDataKV) {
    try {
        const consentList = await herbsDataKV.get("consent_list", "json") || [];
        if (!consentList.includes(chatId)) {
            consentList.push(chatId);
            await herbsDataKV.put("consent_list", JSON.stringify(consentList));
        }
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * إظهار رسالة الموافقة
 */
export async function showConsentMessage(botToken, chatId, herbsDataKV) {
    const message = await herbsDataKV.get("MSG_CONSENT_REQUIRED") || 
        `مرحبا بك! عليك قراءة الشروط والسياسات.  
ولن تتمكن من استخدام البوت إلا إذا وافقت عليها.`;

    const keyboard = {
        inline_keyboard: [
            [
                { text: "📜 الشروط والأحكام", url: `${WORKER_URL}/terms?chatId=${chatId}` },
                { text: "🔒 سياسة الخصوصية", url: `${WORKER_URL}/privacy?chatId=${chatId}` }
            ],
            [
                { text: "✅ أوافق على الشروط", callback_data: `consent_accept_${chatId}` }
            ]
        ]
    };

    await sendMessage(botToken, chatId, message, { reply_markup: keyboard });
}

/**
 * معالجة قبول الموافقة
 */
export async function handleConsentAccept(botToken, chatId, callbackQueryId, herbsDataKV) {
    const success = await addToConsentList(chatId, herbsDataKV);
    
    if (success) {
        const consentSuccessMsg = await herbsDataKV.get("MSG_CONSENT_SUCCESS") ||
            "🎉 شكراً لموافقتك! يمكنك الآن استخدام البوت.\n\nاكتب اسم أي عشبة للبحث عنها.";
        await sendMessage(botToken, chatId, consentSuccessMsg);
    } else {
        const consentErrorMsg = await herbsDataKV.get("MSG_CONSENT_ERROR") ||
            "⚠️ حدث خطأ في حفظ موافقتك. حاول مرة أخرى.";
        await sendMessage(botToken, chatId, consentErrorMsg);
    }
}
