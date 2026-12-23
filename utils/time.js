// ===== استيراد الثوابت =====
import { CAIRO_HOUR_OFFSET } from '../config.js';

// ===== دوال معالجة الوقت والمناطق الزمنية =====

/**
 * إضافة مستخدم إلى مجموعة التوقيت المناسبة
 */
export async function addUserToOffsetGroup(chatId, userHour, herbsDataKV) {
    try {
        // إزالة المستخدم من جميع المجموعات أولاً
        await removeUserFromAllGroups(chatId, herbsDataKV);
        
        const now = new Date();
        const cairoHour = (now.getUTCHours() + CAIRO_HOUR_OFFSET) % 24;
        const userCurrentHour = userHour % 24;
        
        // حساب فارق التوقيت
        let offset = userCurrentHour - cairoHour;
        
        // تصحيح الفارق إذا كان كبيراً
        if (offset > 12) offset -= 24;
        if (offset < -12) offset += 24;
        
        // اسم المجموعة بناءً على الفارق
        const groupName = offset >= 0 ? `offsetgroup${offset}` : `offsetgroup-${Math.abs(offset)}`;
        
        // جلب المجموعة الحالية أو إنشاء جديدة
        const group = await herbsDataKV.get(groupName, 'json') || [];
        if (!group.includes(chatId)) {
            group.push(chatId);
            await herbsDataKV.put(groupName, JSON.stringify(group));
        }
        
        console.log(`✅ تم إضافة المستخدم ${chatId} إلى ${groupName} (فارق: ${offset} ساعة)`);
        
        return { success: true, offset, groupName };
        
    } catch (error) {
        console.error("❌ خطأ في addUserToOffsetGroup:", error);
        return { success: false, error: error.message };
    }
}

/**
 * إزالة المستخدم من جميع مجموعات الوقت
 */
export async function removeUserFromAllGroups(chatId, herbsDataKV) {
    try {
        const keys = await herbsDataKV.list();
        let removed = false;
        
        for (const key of keys.keys) {
            if (key.name.startsWith('offsetgroup')) {
                const group = await herbsDataKV.get(key.name, 'json') || [];
                const index = group.indexOf(chatId);
                
                if (index !== -1) {
                    group.splice(index, 1);
                    await herbsDataKV.put(key.name, JSON.stringify(group));
                    removed = true;
                    console.log(`🗑️ تم إزالة المستخدم ${chatId} من ${key.name}`);
                }
            }
        }
        
        return removed;
        
    } catch (error) {
        console.error("❌ خطأ في removeUserFromAllGroups:", error);
        return false;
    }
}

/**
 * الحصول على فارق الوقت للمستخدم
 */
export async function getUserTimeOffset(chatId, herbsDataKV) {
    try {
        const keys = await herbsDataKV.list();
        
        for (const key of keys.keys) {
            if (key.name.startsWith('offsetgroup')) {
                const group = await herbsDataKV.get(key.name, 'json') || [];
                if (group.includes(chatId)) {
                    const match = key.name.match(/offsetgroup(-?\d+)/);
                    if (match) {
                        const offset = parseInt(match[1]);
                        console.log(`⏰ المستخدم ${chatId} في مجموعة ${key.name} (فارق: ${offset})`);
                        return offset;
                    }
                }
            }
        }
        
        console.log(`ℹ️ المستخدم ${chatId} ليس في أي مجموعة وقت`);
        return null;
        
    } catch (error) {
        console.error("❌ خطأ في getUserTimeOffset:", error);
        return null;
    }
}

/**
 * حساب الساعة المحلية للمستخدم بناءً على فارق التوقيت
 */
export function calculateUserLocalHour(cairoHour, offset) {
    let userLocalHour = (cairoHour + offset) % 24;
    if (userLocalHour < 0) userLocalHour += 24;
    return userLocalHour;
}

/**
 * التحقق مما إذا كانت الساعة الحالية توقيت مناسب لإرسال الرسائل للمستخدم
 */
export function isSuitableTimeForUser(cairoHour, userOffset, targetHours = [7, 14, 22]) {
    const userLocalHour = calculateUserLocalHour(cairoHour, userOffset);
    return targetHours.includes(userLocalHour);
}

/**
 * الحصول على الوقت الحالي بتوقيت القاهرة
 */
export function getCurrentCairoTime() {
    const now = new Date();
    const cairoHour = (now.getUTCHours() + CAIRO_HOUR_OFFSET) % 24;
    const cairoMinutes = now.getUTCMinutes();
    
    return {
        hour: cairoHour,
        minutes: cairoMinutes,
        fullHour: cairoHour + (cairoMinutes / 60)
    };
}

/**
 * تحويل الوقت إلى تنسيق عربي مقروء
 */
export function formatTimeToArabic(hour, minutes = 0) {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    
    const hourStr = hour.toString().split('').map(digit => 
        arabicNumbers[parseInt(digit)] || digit
    ).join('');
    
    const minutesStr = minutes.toString().split('').map(digit => 
        arabicNumbers[parseInt(digit)] || digit
    ).join('');
    
    const period = hour < 12 ? 'ص' : 'م';
    const displayHour = hour % 12 || 12;
    
    const displayHourStr = displayHour.toString().split('').map(digit => 
        arabicNumbers[parseInt(digit)] || digit
    ).join('');
    
    return {
        digital: `${hourStr}:${minutesStr.padStart(2, '٠')}`,
        readable: `${displayHourStr}:${minutesStr.padStart(2, '٠')} ${period}`,
        hour: hourStr,
        minutes: minutesStr,
        period: period
    };
}

/**
 * حساب فارق التوقيت بين توقيتين
 */
export function calculateTimeDifference(hour1, hour2) {
    let diff = hour2 - hour1;
    
    if (diff > 12) diff -= 24;
    if (diff < -12) diff += 24;
    
    return diff;
}

/**
 * التحقق من صحة إدخال الساعة
 */
export function validateHourInput(input) {
    const hour = parseInt(input);
    
    if (isNaN(hour)) {
        return {
            valid: false,
            error: 'يجب إدخال رقم'
        };
    }
    
    if (hour < 0 || hour > 23) {
        return {
            valid: false,
            error: 'يجب أن يكون الرقم بين 0 و 23'
        };
    }
    
    return {
        valid: true,
        hour: hour,
        display: formatTimeToArabic(hour).readable
    };
}

/**
 * تحويل الساعة من صيغة 24 ساعة إلى صيغة 12 ساعة
 */
export function convertTo12HourFormat(hour) {
    if (hour === 0) return { hour: 12, period: 'ص' };
    if (hour === 12) return { hour: 12, period: 'م' };
    if (hour < 12) return { hour: hour, period: 'ص' };
    return { hour: hour - 12, period: 'م' };
}

/**
 * الحصول على اسم الفترة الزمنية
 */
export function getTimePeriodName(hour) {
    if (hour >= 5 && hour < 12) return 'الصباح';
    if (hour >= 12 && hour < 17) return 'الظهر';
    if (hour >= 17 && hour < 21) return 'المساء';
    return 'الليل';
}

/**
 * إنشاء جدول زمني للرسائل اليومية
 */
export function createDailySchedule(userOffset) {
    const targetCairoHours = [7, 14, 22];
    const schedule = [];
    
    targetCairoHours.forEach(cairoHour => {
        const userLocalHour = calculateUserLocalHour(cairoHour, userOffset);
        const userTime = convertTo12HourFormat(userLocalHour);
        const cairoTime = convertTo12HourFormat(cairoHour);
        const periodName = getTimePeriodName(userLocalHour);
        
        schedule.push({
            cairoTime: cairoHour,
            userTime: userLocalHour,
            display: {
                user: formatTimeToArabic(userLocalHour).readable,
                cairo: formatTimeToArabic(cairoHour).readable,
                period: periodName
            },
            description: `${formatTimeToArabic(userLocalHour).readable} (${periodName})`
        });
    });
    
    return schedule;
}

/**
 * التحقق مما إذا كان الوقت الحالي مناسب لإرسال رسائل الكرونوثيرابي
 */
export function isChronotherapyTime() {
    const currentCairo = getCurrentCairoTime();
    const targetHours = [7, 14, 22];
    
    // التحقق مع هامش ±5 دقائق
    for (const targetHour of targetHours) {
        if (Math.abs(currentCairo.fullHour - targetHour) <= 0.083) { // 5 دقائق ≈ 0.083 ساعة
            return {
                isTime: true,
                targetHour: targetHour,
                currentHour: currentCairo.hour,
                minutesDiff: Math.round((currentCairo.fullHour - targetHour) * 60)
            };
        }
    }
    
    return { isTime: false };
}

/**
 * حساب الوقت المتبقي للرسالة التالية
 */
export function getTimeUntilNextMessage(userOffset) {
    const now = new Date();
    const currentCairoHour = (now.getUTCHours() + CAIRO_HOUR_OFFSET) % 24;
    const targetHours = [7, 14, 22];
    
    let nextHour = null;
    let minDiff = Infinity;
    
    // البحث عن أقرب ساعة مستهدفة في المستقبل
    for (const target of targetHours) {
        let diff = target - currentCairoHour;
        if (diff < 0) diff += 24; // إذا كانت الساعة قد مرت
        
        if (diff < minDiff && diff > 0) {
            minDiff = diff;
            nextHour = target;
        }
    }
    
    // إذا لم توجد ساعة مستقبلية، نأخذ أول ساعة في اليوم التالي
    if (nextHour === null) {
        nextHour = targetHours[0];
        minDiff = (24 - currentCairoHour) + nextHour;
    }
    
    // حساب الساعة المحلية للمستخدم
    const userNextHour = calculateUserLocalHour(nextHour, userOffset);
    
    return {
        nextCairoHour: nextHour,
        nextUserHour: userNextHour,
        hoursUntil: Math.floor(minDiff),
        minutesUntil: Math.round((minDiff - Math.floor(minDiff)) * 60),
        display: {
            cairo: formatTimeToArabic(nextHour).readable,
            user: formatTimeToArabic(userNextHour).readable,
            arabic: `بعد ${Math.floor(minDiff)} ساعة و ${Math.round((minDiff - Math.floor(minDiff)) * 60)} دقيقة`
        }
    };
}

/**
 * تسجيل وقت النشاط الأخير للمستخدم
 */
export async function updateUserLastActivity(chatId, herbsDataKV) {
    try {
        const timestamp = Date.now();
        await herbsDataKV.put(`last_active_${chatId}`, timestamp.toString());
        return true;
    } catch (error) {
        console.error("❌ خطأ في updateUserLastActivity:", error);
        return false;
    }
}

/**
 * الحصول على وقت النشاط الأخير للمستخدم
 */
export async function getUserLastActivity(chatId, herbsDataKV) {
    try {
        const timestamp = await herbsDataKV.get(`last_active_${chatId}`);
        return timestamp ? parseInt(timestamp) : null;
    } catch (error) {
        console.error("❌ خطأ في getUserLastActivity:", error);
        return null;
    }
}

/**
 * التحقق مما إذا كان المستخدم نشطاً مؤخراً
 */
export async function isUserRecentlyActive(chatId, herbsDataKV, thresholdHours = 24) {
    try {
        const lastActive = await getUserLastActivity(chatId, herbsDataKV);
        if (!lastActive) return false;
        
        const hoursSinceLastActive = (Date.now() - lastActive) / (1000 * 60 * 60);
        return hoursSinceLastActive <= thresholdHours;
    } catch (error) {
        console.error("❌ خطأ في isUserRecentlyActive:", error);
        return false;
    }
}

// ===== تصدير ككامل =====
export default {
    addUserToOffsetGroup,
    removeUserFromAllGroups,
    getUserTimeOffset,
    calculateUserLocalHour,
    isSuitableTimeForUser,
    getCurrentCairoTime,
    formatTimeToArabic,
    calculateTimeDifference,
    validateHourInput,
    convertTo12HourFormat,
    getTimePeriodName,
    createDailySchedule,
    isChronotherapyTime,
    getTimeUntilNextMessage,
    updateUserLastActivity,
    getUserLastActivity,
    isUserRecentlyActive
};
