// ===== الثوابت العامة =====
export const GROUP = "https://t.me/oshbagroup";
export const CHANNEL = "https://t.me/oshbachannel";
export const CAIRO_HOUR_OFFSET = 2; // UTC+2
export const WORKER_URL = "https://abc.divme.workers.dev";

// ===== أوقات الرسائل المجدولة =====
export const TARGET_CAIRO_HOURS = [7, 14, 22];

// ===== روابط البحث العلمي =====
export const SEARCH_URLS = {
    pubmed: (query) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query)}`,
    scholar: (query) => `https://scholar.google.com/scholar?q=${encodeURIComponent(query)}`
};

// ===== إعدادات التخزين المؤقت =====
export const CACHE_CONFIG = {
    SEARCH_CACHE_DURATION: 10 * 60 * 1000, // 10 دقائق
    DATA_CACHE_DURATION: 5 * 60 * 1000,    // 5 دقائق
    MAX_CACHE_SIZE: 1000                   // أقصى عدد للمدخلات
};
