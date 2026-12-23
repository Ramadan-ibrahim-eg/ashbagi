// utils/search.js

export function normalize(text) {
    if (!text || typeof text !== 'string') return "";
    let result = text.toLowerCase()
        .replace(/[أإآٱ]/g, "ا")
        .replace(/[ة]/g, "ه")
        .replace(/[ى]/g, "ي")
        .replace(/[ًٌٍَُِّّْ]/g, "")
        .replace(/[^ا-يa-z0-9\s]/g, " ")
        .replace(/\s+/g, " ");
    return result.trim();
}

/**
 * البحث الشامل في كامل محتوى ملف الأعشاب
 */
export function searchHerbs(query, herbsData) {
    if (!query || !herbsData) return [];
    const normalizedQuery = normalize(query);
    const results = [];

    for (const [key, herb] of Object.entries(herbsData)) {
        let score = 0;

        // 1. البحث في الأسماء (أولوية قصوى)
        if (normalize(herb.arabic_name).includes(normalizedQuery)) score += 100;
        if (normalize(herb.latin_name).includes(normalizedQuery)) score += 80;
        
        // 2. البحث في الأسماء البديلة
        if (herb.other_names?.some(n => normalize(n).includes(normalizedQuery))) score += 70;

        // 3. البحث الشامل في بقية الحقول (الفوائد، التحذيرات، الوصف الكيميائي)
        const fieldsToSearch = [
            herb.traditional_use,
            herb.chemical_details,
            herb.family,
            herb.safety_warning,
            herb.clinical_finding?.result,
            ...(herb.contraindications || []),
            ...(herb.main_compounds || [])
        ];

        for (const field of fieldsToSearch) {
            if (field && typeof field === 'string' && normalize(field).includes(normalizedQuery)) {
                score += 30; // إضافة نقاط أقل للبحث في المحتوى لضمان ظهور الأسماء أولاً
            }
        }

        if (score > 0) {
            results.push({ key, data: herb, score });
        }
    }

    // ترتيب النتائج: الأكثر مطابقة أولاً
    return results.sort((a, b) => b.score - a.score);
}
