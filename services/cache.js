// التخزين المؤقت في الذاكرة
const userSearchCache = new Map();
const userSettingTime = new Map();

/**
 * تخزين نتائج البحث للمستخدم
 */
export function setSearchCache(chatId, query, results) {
    const cacheKey = `search_${chatId}`;
    userSearchCache.set(cacheKey, {
        query: query,
        results: results,
        timestamp: Date.now()
    });
}

/**
 * جلب نتائج البحث المخزنة
 */
export function getSearchCache(chatId) {
    const cacheKey = `search_${chatId}`;
    const cacheData = userSearchCache.get(cacheKey);
    
    // التحقق من انتهاء الصلاحية (10 دقائق)
    if (!cacheData || Date.now() - cacheData.timestamp > 10 * 60 * 1000) {
        userSearchCache.delete(cacheKey);
        return null;
    }
    
    return cacheData;
}

/**
 * تخزين حالة ضبط الوقت
 */
export function setTimeSettingState(chatId, state) {
    userSettingTime.set(chatId, {
        ...state,
        timestamp: Date.now()
    });
}

/**
 * جلب حالة ضبط الوقت
 */
export function getTimeSettingState(chatId) {
    return userSettingTime.get(chatId);
}

/**
 * حذف حالة ضبط الوقت
 */
export function deleteTimeSettingState(chatId) {
    userSettingTime.delete(chatId);
}

/**
 * حذف بيانات المستخدم من الكاش
 */
export function clearUserCache(chatId) {
    userSearchCache.delete(`search_${chatId}`);
    userSettingTime.delete(chatId);
}
