// ===== استيراد الموديولات الأساسية =====
import { 
    handleStartCommand,
    handleHelpCommand,
    handleSetTimeCommand,
    handleTimeInput,
    handleRemoveTimeCommand,
    handleShutoffCommand,
    handleDefaultMessage
} from './handlers/commands.js';

import { 
    checkConsent, 
    showConsentMessage,
    handleConsentAccept 
} from './handlers/consent.js';

import { 
    handleSearch,
    showSearchResultsText,
    handleGetCommand
} from './handlers/search.js';

import { formatHerbSimple } from './handlers/herbFormatter.js';
import { sendMessage, answerCallbackQuery } from './utils/telegram.js';
import { getTimeSettingState } from './services/cache.js';

// ===== النقطة الرئيسية للـ Worker =====
export default {
    async fetch(request, env, ctx) {
        try {
            const { BOT_TOKEN, HERBS_DATA } = env;
            
            if (!BOT_TOKEN) {
                return new Response("Server configuration error", { status: 500 });
            }
            
            const url = new URL(request.url);
            
            // ===== معالجة طلبات GET (صفحات الويب) =====
            if (request.method === "GET") {
                const path = url.pathname;
                
                // صفحات HTML الموجودة
                if (path === "/privacy" || path === "/terms") {
                    try {
                        const pageName = path === "/privacy" ? "PRIVACY.html" : "TERMS.html";
                        
                        // محاولة استيراد الملف من مجلد web
                        let htmlContent;
                        try {
                            const module = await import(`./web/${pageName}`);
                            htmlContent = module.default || module.html || module;
                        } catch (importError) {
                            // إذا فشل الاستيراد، جرب KV
                            const key = path === "/privacy" ? "PRIVACY" : "TERMS";
                            htmlContent = await HERBS_DATA.get(key);
                        }
                        
                        if (htmlContent) {
                            return new Response(htmlContent, {
                                headers: { "Content-Type": "text/html; charset=utf-8" }
                            });
                        } else {
                            return new Response("الصفحة غير متوفرة", { status: 404 });
                        }
                    } catch (error) {
                        return new Response("خطأ في تحميل الصفحة", { status: 500 });
                    }
                }
                
                // صفحة الصحة
                if (path === "/health") {
                    return new Response(JSON.stringify({
                        status: "healthy",
                        timestamp: new Date().toISOString()
                    }), {
                        headers: { "Content-Type": "application/json" }
                    });
                }
                
                // إعادة توجيه إلى البوت
                return Response.redirect("https://t.me/oshbabot", 302);
            }
            
            // ===== معالجة طلبات POST (ويبهوك تيليجرام) =====
            if (request.method === "POST") {
                const update = await request.json();
                
                let chatId = null;
                let callbackQuery = null;
                
                if (update.message?.chat?.id) {
                    chatId = update.message.chat.id;
                } else if (update.callback_query) {
                    callbackQuery = update.callback_query;
                    chatId = callbackQuery.message?.chat?.id;
                }
                
                if (!chatId) {
                    return new Response("OK");
                }
                
                // ===== معالجة الكال باك =====
                if (callbackQuery) {
                    const callbackData = callbackQuery.data || "";
                    
                    if (callbackData.startsWith('consent_accept_')) {
                        await handleConsentAccept(BOT_TOKEN, chatId, callbackQuery.id, HERBS_DATA);
                    }
                    
                    await answerCallbackQuery(BOT_TOKEN, callbackQuery.id);
                    return new Response("OK");
                }
                
                // ===== التحقق من الموافقة =====
                const hasConsent = await checkConsent(chatId, HERBS_DATA);
                
                if (!hasConsent) {
                    await showConsentMessage(BOT_TOKEN, chatId, HERBS_DATA);
                    return new Response("OK");
                }
                
                // ===== معالجة الأوامر والنصوص =====
                const userText = update.message?.text?.trim() || "";
                
                // معالجة الأوامر
                switch (true) {
                    case userText === "/start":
                        await handleStartCommand(BOT_TOKEN, chatId, HERBS_DATA);
                        break;
                        
                    case userText === "/help":
                        await handleHelpCommand(BOT_TOKEN, chatId, HERBS_DATA);
                        break;
                        
                    case userText === "/settime":
                        await handleSetTimeCommand(BOT_TOKEN, chatId, HERBS_DATA);
                        break;
                        
                    case userText === "/removetime":
                        await handleRemoveTimeCommand(BOT_TOKEN, chatId, HERBS_DATA);
                        break;
                        
                    case userText === "/shutoff":
                        await handleShutoffCommand(BOT_TOKEN, chatId, HERBS_DATA);
                        break;
                        
                    case userText.startsWith("/get"):
                        const handled = await handleGetCommand(BOT_TOKEN, chatId, userText);
                        if (handled) return new Response("OK");
                        break;
                        
                    default:
                        // معالجة إدخال الوقت
                        const timeState = getTimeSettingState(chatId);
                        if (timeState && timeState.step === 'waiting_for_hour') {
                            await handleTimeInput(BOT_TOKEN, chatId, userText, HERBS_DATA);
                            return new Response("OK");
                        }
                        
                        // البحث المباشر
                        if (userText && userText.trim().length > 0 && !userText.startsWith("/")) {
                            const results = await handleSearch(BOT_TOKEN, chatId, userText);
                            
                            if (results) {
                                if (results.length === 1) {
                                    const herbText = await formatHerbSimple(results[0].data);
                                    await sendMessage(BOT_TOKEN, chatId, herbText);
                                } else {
                                    await showSearchResultsText(BOT_TOKEN, chatId, userText, results);
                                }
                            }
                            return new Response("OK");
                        }
                        
                        // رسالة افتراضية
                        if (userText === "") {
                            await handleDefaultMessage(BOT_TOKEN, chatId, HERBS_DATA);
                        }
                }
                
                return new Response("OK");
            }
            
            return new Response("Method not allowed", { status: 405 });
            
        } catch (error) {
            console.error(`Error: ${error.message}`);
            return new Response("Server Error", { status: 500 });
        }
    },
    
    // ===== نظام الكرونوثيرابي المجدول =====
    async scheduled(event, env, ctx) {
        const { BOT_TOKEN, HERBS_DATA } = env;
        const { handleChronotherapy } = await import('./services/chronotherapy.js');
        await handleChronotherapy(BOT_TOKEN, HERBS_DATA);
    }
};
