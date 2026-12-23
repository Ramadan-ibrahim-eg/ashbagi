// ===== دوال البحث والتطبيع =====

/**
 * تطبيع النص العربي للبحث (تحويل جميع الاختلافات إلى صيغة موحدة)
 */
export function normalize(text) {
    if (!text || typeof text !== 'string') return "";
    
    let result = text.toLowerCase();
    
    // توحيد الأحرف العربية
    result = result
        .replace(/[أإآٱ]/g, "ا")          // جميع أشكال الألف
        .replace(/[ة]/g, "ه")             // التاء المربوطة إلى هاء
        .replace(/[ى]/g, "ي")             // الألف المقصورة إلى ياء
        .replace(/[ؤئء]/g, "")            // إزالة همزة الوصل والقطع
        .replace(/[ًٌٍَُِّّْ]/g, "")      // إزالة الحركات
        .replace(/[^ا-يa-z0-9\s]/g, " ")  // إزالة الرموز غير المرغوبة
        .replace(/\s+/g, " ");            // تقليل المسافات المتعددة
    
    return result.trim();
}

/**
 * البحث في بيانات الأعشاب (النسخة المحسنة)
 */
export function searchHerbs(query, herbsData) {
    try {
        if (!query || !herbsData) return [];
        
        const normalizedQuery = normalize(query);
        if (!normalizedQuery || normalizedQuery.length < 2) return [];
        
        const results = [];
        const queryWords = normalizedQuery.split(' ').filter(word => word.length > 1);
        
        for (const [herbKey, herbData] of Object.entries(herbsData)) {
            try {
                if (!herbData || typeof herbData !== 'object') continue;
                
                let score = 0;
                let foundFields = [];
                
                // جمع كل النصوص المرتبطة بالعشبة للبحث
                const herbText = collectHerbTextForSearch(herbData, herbKey);
                
                // 1. البحث بالتطابق الكامل
                if (herbText.includes(normalizedQuery)) {
                    score += 15;
                    foundFields.push('تطابق_كامل');
                }
                
                // 2. البحث بجميع الكلمات
                if (queryWords.length > 1) {
                    const allWordsFound = queryWords.every(word => herbText.includes(word));
                    if (allWordsFound) {
                        score += 12;
                        foundFields.push('جميع_الكلمات');
                    }
                }
                
                // 3. البحث الجزئي لكل كلمة
                for (const word of queryWords) {
                    if (herbText.includes(word)) {
                        score += 5;
                        if (!foundFields.includes('كلمات_جزئية')) {
                            foundFields.push('كلمات_جزئية');
                        }
                    }
                }
                
                // 4. تحسين النتيجة للتطابق في الحقول المهمة
                score += boostScoreForImportantFields(herbData, normalizedQuery, queryWords);
                
                // 5. تحسين النتيجة إذا كان البحث في الاسم العربي
                if (herbData.arabic_name) {
                    const arabicNameNormalized = normalize(herbData.arabic_name);
                    if (arabicNameNormalized.includes(normalizedQuery)) {
                        score += 20;
                        foundFields.push('الاسم_العربي');
                    }
                }
                
                // 6. تحسين النتيجة إذا كان البحث في الاسم اللاتيني
                if (herbData.latin_name) {
                    const latinNameLower = herbData.latin_name.toLowerCase();
                    if (latinNameLower.includes(query.toLowerCase())) {
                        score += 18;
                        foundFields.push('الاسم_اللاتيني');
                    }
                }
                
                // إذا كان هناك نتيجة، نضيفها
                if (score > 0) {
                    results.push({
                        key: herbKey,
                        data: herbData,
                        name: herbData.arabic_name || herbKey,
                        latin: herbData.latin_name || "",
                        score: score,
                        foundIn: foundFields,
                        matchQuality: calculateMatchQuality(score, query.length)
                    });
                }
                
            } catch (e) {
                console.error(`⚠️ خطأ في معالجة العشبة ${herbKey}:`, e);
            }
        }
        
        // ترتيب النتائج حسب النقاط (من الأعلى للأدنى)
        results.sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            
            // إذا تساوت النقاط، نفضل الأقصر اسماً
            if (a.name && b.name) return a.name.length - b.name.length;
            
            return 0;
        });
        
        // إزالة التكرارات (بناءً على مفتاح العشبة)
        const uniqueResults = [];
        const seenKeys = new Set();
        
        for (const result of results) {
            if (!seenKeys.has(result.key)) {
                uniqueResults.push(result);
                seenKeys.add(result.key);
            }
        }
        
        return uniqueResults.slice(0, 50); // حد أقصى 50 نتيجة
        
    } catch (error) {
        console.error("❌ خطأ في searchHerbs:", error);
        return [];
    }
}

/**
 * جمع كل النصوص المرتبطة بعشبة للبحث
 */
function collectHerbTextForSearch(herbData, herbKey) {
    let allText = '';
    
    // إضافة جميع الحقول النصية
    const textFields = [
        'arabic_name',
        'latin_name',
        'other_names',
        'traditional_use',
        'chemical_details',
        'family',
        'dosage',
        'safety_warning'
    ];
    
    textFields.forEach(field => {
        const value = herbData[field];
        if (value) {
            if (Array.isArray(value)) {
                value.forEach(item => {
                    allText += ' ' + normalize(item);
                });
            } else if (typeof value === 'string') {
                allText += ' ' + normalize(value);
            }
        }
    });
    
    // إضافة المركبات الكيميائية
    if (Array.isArray(herbData.main_compounds)) {
        herbData.main_compounds.forEach(compound => {
            allText += ' ' + normalize(compound);
        });
    }
    
    // إضافة الموانع
    if (Array.isArray(herbData.contraindications)) {
        herbData.contraindications.forEach(contra => {
            allText += ' ' + normalize(contra);
        });
    }
    
    // إضافة النتائج السريرية
    if (herbData.clinical_finding) {
        if (typeof herbData.clinical_finding === 'object' && herbData.clinical_finding.result) {
            allText += ' ' + normalize(herbData.clinical_finding.result);
        } else if (typeof herbData.clinical_finding === 'string') {
            allText += ' ' + normalize(herbData.clinical_finding);
        }
    }
    
    // إضافة مفتاح العشبة نفسه
    allText += ' ' + normalize(herbKey);
    
    return allText;
}

/**
 * تحسين النقاط للحقول المهمة
 */
function boostScoreForImportantFields(herbData, normalizedQuery, queryWords) {
    let boost = 0;
    
    // 1. الاسم العربي (أهم حقل)
    if (herbData.arabic_name) {
        const arabicNormalized = normalize(herbData.arabic_name);
        if (arabicNormalized === normalizedQuery) boost += 25;
    }
    
    // 2. الاسم اللاتيني
    if (herbData.latin_name) {
        const latinLower = herbData.latin_name.toLowerCase();
        if (latinLower.includes(normalizedQuery)) boost += 20;
    }
    
    // 3. الأسماء البديلة
    if (herbData.other_names) {
        if (Array.isArray(herbData.other_names)) {
            herbData.other_names.forEach(name => {
                if (normalize(name) === normalizedQuery) boost += 18;
            });
        } else if (typeof herbData.other_names === 'string') {
            if (normalize(herbData.other_names) === normalizedQuery) boost += 18;
        }
    }
    
    // 4. المركبات الكيميائية
    if (Array.isArray(herbData.main_compounds)) {
        herbData.main_compounds.forEach(compound => {
            const compoundNormalized = normalize(compound);
            if (compoundNormalized === normalizedQuery) boost += 15;
            
            // التحقق من كل كلمة في المركب
            queryWords.forEach(word => {
                if (compoundNormalized.includes(word)) boost += 8;
            });
        });
    }
    
    return boost;
}

/**
 * حساب جودة المطابقة
 */
function calculateMatchQuality(score, queryLength) {
    const maxScore = 100;
    const normalizedScore = Math.min(score, maxScore);
    const quality = (normalizedScore / maxScore) * 100;
    
    if (quality >= 80) return 'ممتاز';
    if (quality >= 60) return 'جيد';
    if (quality >= 40) return 'متوسط';
    if (quality >= 20) return 'ضعيف';
    return 'ضعيف_جدا';
}

/**
 * البحث السريع (للمطابقة الدقيقة في الأسماء)
 */
export function quickSearch(query, herbsData) {
    try {
        if (!query || !herbsData) return [];
        
        const normalizedQuery = normalize(query);
        const exactMatches = [];
        const partialMatches = [];
        
        for (const [herbKey, herbData] of Object.entries(herbsData)) {
            // البحث في الاسم العربي
            if (herbData.arabic_name && normalize(herbData.arabic_name) === normalizedQuery) {
                exactMatches.push({
                    key: herbKey,
                    data: herbData,
                    matchType: 'الاسم_العربي',
                    confidence: 100
                });
                continue;
            }
            
            // البحث في الاسم اللاتيني
            if (herbData.latin_name && herbData.latin_name.toLowerCase() === query.toLowerCase()) {
                exactMatches.push({
                    key: herbKey,
                    data: herbData,
                    matchType: 'الاسم_اللاتيني',
                    confidence: 95
                });
                continue;
            }
            
            // البحث في الأسماء البديلة
            if (herbData.other_names) {
                let foundInOtherNames = false;
                
                if (Array.isArray(herbData.other_names)) {
                    herbData.other_names.forEach(name => {
                        if (normalize(name) === normalizedQuery) {
                            exactMatches.push({
                                key: herbKey,
                                data: herbData,
                                matchType: 'اسم_بديل',
                                confidence: 90
                            });
                            foundInOtherNames = true;
                        }
                    });
                } else if (typeof herbData.other_names === 'string') {
                    if (normalize(herbData.other_names) === normalizedQuery) {
                        exactMatches.push({
                            key: herbKey,
                            data: herbData,
                            matchType: 'اسم_بديل',
                            confidence: 90
                        });
                        foundInOtherNames = true;
                    }
                }
                
                if (foundInOtherNames) continue;
            }
            
            // البحث الجزئي في الاسم العربي
            if (herbData.arabic_name && normalize(herbData.arabic_name).includes(normalizedQuery)) {
                partialMatches.push({
                    key: herbKey,
                    data: herbData,
                    matchType: 'اسم_عربي_جزئي',
                    confidence: 70
                });
            }
        }
        
        // إرجاع المطابقات الدقيقة أولاً، ثم الجزئية
        return [...exactMatches, ...partialMatches];
        
    } catch (error) {
        console.error("❌ خطأ في quickSearch:", error);
        return [];
    }
}

/**
 * البحث المتقدم (باستخدام عوامل تصفية)
 */
export function advancedSearch(query, herbsData, filters = {}) {
    try {
        let results = searchHerbs(query, herbsData);
        
        // تطبيق الفلاتر إذا وجدت
        if (filters.family) {
            results = results.filter(result => 
                result.data.family && 
                normalize(result.data.family).includes(normalize(filters.family))
            );
        }
        
        if (filters.hasResearch) {
            results = results.filter(result => 
                result.data.clinical_finding && 
                (typeof result.data.clinical_finding === 'string' || 
                 (typeof result.data.clinical_finding === 'object' && result.data.clinical_finding.result))
            );
        }
        
        if (filters.hasSafetyWarning) {
            results = results.filter(result => 
                result.data.safety_warning && 
                result.data.safety_warning.trim().length > 0
            );
        }
        
        if (filters.minCompounds) {
            results = results.filter(result => 
                Array.isArray(result.data.main_compounds) && 
                result.data.main_compounds.length >= filters.minCompounds
            );
        }
        
        return results;
        
    } catch (error) {
        console.error("❌ خطأ في advancedSearch:", error);
        return [];
    }
}

/**
 * البحث عن عشبة بالمفتاح المباشر
 */
export function getHerbByKey(key, herbsData) {
    try {
        if (!key || !herbsData) return null;
        
        const herb = herbsData[key];
        if (!herb) return null;
        
        return {
            key: key,
            data: herb,
            name: herb.arabic_name || key,
            latin: herb.latin_name || ""
        };
        
    } catch (error) {
        console.error("❌ خطأ في getHerbByKey:", error);
        return null;
    }
}

/**
 * الحصول على قائمة بجميع الأعشاب
 */
export function getAllHerbs(herbsData, limit = 100) {
    try {
        if (!herbsData) return [];
        
        const herbs = Object.entries(herbsData).map(([key, data]) => ({
            key: key,
            data: data,
            name: data.arabic_name || key,
            latin: data.latin_name || "",
            family: data.family || ""
        }));
        
        // ترتيب أبجدي حسب الاسم العربي
        herbs.sort((a, b) => {
            const nameA = a.name || '';
            const nameB = b.name || '';
            return nameA.localeCompare(nameB, 'ar');
        });
        
        return herbs.slice(0, limit);
        
    } catch (error) {
        console.error("❌ خطأ في getAllHerbs:", error);
        return [];
    }
}

/**
 * البحث بالأولوية (يبدأ بالبحث السريع، ثم العام)
 */
export function prioritySearch(query, herbsData) {
    // أولاً: البحث السريع للمطابقة الدقيقة
    const quickResults = quickSearch(query, herbsData);
    if (quickResults.length > 0) {
        return quickResults.map(result => ({
            ...result,
            searchType: 'سريع'
        }));
    }
    
    // ثانياً: البحث العام
    const generalResults = searchHerbs(query, herbsData);
    return generalResults.map(result => ({
        ...result,
        searchType: 'عام'
    }));
}

/**
 * تقسيم النتائج إلى فئات
 */
export function categorizeResults(results) {
    const categories = {
        exactMatches: [],
        highConfidence: [],
        mediumConfidence: [],
        lowConfidence: []
    };
    
    results.forEach(result => {
        if (result.confidence >= 90) {
            categories.exactMatches.push(result);
        } else if (result.score >= 50) {
            categories.highConfidence.push(result);
        } else if (result.score >= 30) {
            categories.mediumConfidence.push(result);
        } else {
            categories.lowConfidence.push(result);
        }
    });
    
    return categories;
}

/**
 * توليد كلمات مقترحة للبحث
 */
export function generateSearchSuggestions(query, herbsData, maxSuggestions = 5) {
    try {
        if (!query || query.length < 2) return [];
        
        const suggestions = new Set();
        const normalizedQuery = normalize(query);
        
        // البحث في الأسماء العربية
        Object.values(herbsData).forEach(herb => {
            if (herb.arabic_name && normalize(herb.arabic_name).startsWith(normalizedQuery)) {
                suggestions.add(herb.arabic_name);
            }
        });
        
        // إذا لم توجد اقتراحات كافية، أضف بعض الأسماء الشائعة
        if (suggestions.size < maxSuggestions) {
            const commonHerbs = ['نعناع', 'زنجبيل', 'بابونج', 'يانسون', 'قرفة'];
            commonHerbs.forEach(herb => {
                if (normalize(herb).startsWith(normalizedQuery)) {
                    suggestions.add(herb);
                }
            });
        }
        
        return Array.from(suggestions).slice(0, maxSuggestions);
        
    } catch (error) {
        console.error("❌ خطأ في generateSearchSuggestions:", error);
        return [];
    }
}

// ===== تصدير ككامل =====
export default {
    normalize,
    searchHerbs,
    quickSearch,
    advancedSearch,
    getHerbByKey,
    getAllHerbs,
    prioritySearch,
    categorizeResults,
    generateSearchSuggestions
};
