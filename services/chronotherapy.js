import { CAIRO_HOUR_OFFSET, TARGET_CAIRO_HOURS } from '../config.js';
import { loadChronoData } from './dataLoader.js';

/**
 * نظام الكرونوثيرابي للرسائل المجدولة
 */
export async function handleChronotherapy(BOT_TOKEN, HERBS_DATA) {
    try {
        if (!BOT_TOKEN) return;
        
        const now = new Date();
        const utcHour = now.getUTCHours();
        const currentCairoHour = (utcHour + CAIRO_HOUR_OFFSET) % 24;
        
        if (!TARGET_CAIRO_HOURS.includes(currentCairoHour)) {
            return;
        }
        
        // تحميل البيانات
        const chronoData = loadChronoData();
        
        const messages = chronoData[currentCairoHour.toString()];
        if (!messages || messages.length === 0) {
            return;
        }
        
        const randomIndex = Math.floor(Math.random() * messages.length);
        const selectedMessage = messages[randomIndex];
        
        // جلب المستخدمين من KV
        const keys = await HERBS_DATA.list();
        
        for (const key of keys.keys) {
            if (!key.name.startsWith('offsetgroup')) continue;
            
            try {
                const match = key.name.match(/offsetgroup(-?\d+)/);
                if (!match) continue;
                
                const offset = parseInt(match[1]);
                
                let userLocalHour = (currentCairoHour + offset) % 24;
                if (userLocalHour < 0) userLocalHour += 24;
                
                if (!TARGET_CAIRO_HOURS.includes(userLocalHour)) {
                    continue;
                }
                
                const users = await HERBS_DATA.get(key.name, "json") || [];
                if (users.length === 0) continue;
                
                for (const userId of users) {
                    try {
                        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                            method: "POST",
                            headers: { 
                                "Content-Type": "application/json",
                                "User-Agent": "ChronoTherapy/1.0"
                            },
                            body: JSON.stringify({
                                chat_id: userId,
                                text: selectedMessage,
                                parse_mode: "Markdown"
                            })
                        });
                        
                        await new Promise(resolve => setTimeout(resolve, 50));
                        
                    } catch (error) {
                        console.error(`Error sending to ${userId}:`, error.message);
                    }
                }
                
            } catch (error) {
                console.error(`خطأ في معالجة المجموعة ${key.name}:`, error.message);
            }
        }
        
    } catch (error) {
        console.error("❌ خطأ في نظام الكرونوثيرابي:", error);
    }
}
