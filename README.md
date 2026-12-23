# العشبجي — Al-Ashbagi

بوت تليجرام لقاعدة أعشاب ثنائية اللغة، اتبنى على Cloudflare Workers من موبايل، ومتوقف قبل الإطلاق.

## المشروع إيه

العشبجي بوت تليجرام بيرد على اسم عشبة بمعلومات منظمة من قاعدة بيانات محلية: الاسم العربي، والاسم اللاتيني، والأسماء البديلة، والفصيلة النباتية، والاستخدام التقليدي، والمركبات الأساسية، وتفاصيل كيميائية، وحقل للجرعة، وتحذيرات سلامة، وموانع استخدام، وحقل لنتيجة مذكورة في المدخل، وحقل لرابط مصدر مقترح. البحث بيشتغل بالاسم العربي أو اللاتيني أو الاسم البديل أو الفصيلة أو اسم المركب.

- أوامر البوت: `/start` و`/help` و`/settime` و`/removetime` و`/shutoff`.
- مسار موافقة: المستخدم لازم يوافق على صفحتي الخصوصية والاستخدام قبل ما يستخدم البوت، والموافقة متخزنة في KV.
- رسايل مجدولة: خدمة chronotherapy بتبعت رسالة على ٣ مواعيد بتوقيت القاهرة (٧ صباحًا، ٢ مساءً، ١٠ مساءً)، وكل مستخدم بيحدد فرق ساعته بأمر `/settime` عشان الرسالة توصله في وقته.
- كاش داخلي للبحث والبيانات، وصلاحية محدودة.
- صفحتا `/privacy` و`/terms` بيتقدموا من نفس الـ worker، والنصوص البديلة بتتقرا من KV.

الأرشيف فيه ٨٧ عشبة في `data/herbs.js`.

## إزاي اتبنى

- اتبنى بالكامل من موبايل.
- على Cloudflare Workers، بصيغة ES modules.
- من غير أي مكتبة خارجية: مفيش npm، مفيش `package.json`، مفيش CDN. المستخدم هو `fetch` وKV بتاعة المنصة بس.
- البيانات في ملفات JS جوه `data/`، والتخزين الدائم في KV (قائمة الموافقة، فروق التوقيت، ونصوص الرسائل).

## ليه متوقف

المشروع اتوقف قبل الإطلاق بساعة، والسبب إن صاحبه مش طبيب. الكود كان جاهز للنشر، لكن النشر معناه إن ناس تاخد معلومات صحية من بوت، وصاحبه مالوش لا حق ولا مؤهل يقدم حاجة زي دي، وخاف إن حد يستخدم المعلومة بشكل غلط. القرار إن المشروع ما ينشرش كمنتج، والكود ينشر كأثر تعليمي بدل ما يتشال.

## تنبيه

المشروع تعليمي. مش مرجع طبي، ومعلوماته مش نصيحة طبية، ومينفعش يبنى عليها أي قرار صحي. المحتوى اللي جواه متجمع من مصادر عامة وقت التطوير، وممكن يكون ناقص أو قديم أو فيه خطأ. اللي بيقرا الكود أو بيشغله مسؤول عن استخدامه.

كل عشبة معاها رابط PubMed مقترح من صاحب المشروع، والروابط دي محتاجة مراجعة يدوية قبل أي استخدام، والمحتوى مش مرجع طبي.

المصادر في القاعدة غير مُتحقَّق منها. مراجعة لاحقة لكل رابط وجدت إن أغلبها لا يدعم الادعاء المكتوب. القاعدة مسودة مرجعية غير مكتملة وليست مرجعًا طبيًا.

## مين كتبه

الكود من إبداع صاحبه. DeepSeek ساعده في التصميم، وGemini في جمع البيانات وتوثيقها.

## الإعداد

- توكن البوت بييجي من متغير بيئة اسمه `BOT_TOKEN`. مفيش أي توكن أو مفتاح مكتوب في الكود.
- KV namespace مربوط باسم `HERBS_DATA`.
- cron trigger للرسايل المجدولة.
- webhook تليجرام متوجه لعنوان الـ worker.
- في `config.js` عنوان الـ worker الأصلي ولينكات القناة والمجموعة؛ تتغير قبل أي تشغيل.

## الملفات

```
worker.js                 نقطة الدخول: webhook وGET للصفحات وscheduled
config.js                 الثوابت: المواعيد، روابط البحث، إعدادات الكاش
data/herbs.js             قاعدة الأعشاب (٨٧ عشبة)
data/chemicals.js         قاموس المركبات الكيميائية
data/chrono.js            نصوص الرسايل المجدولة
handlers/                 الأوامر، الموافقة، البحث، تنسيق العشبة
services/                 الكاش، تحميل البيانات، chronotherapy
utils/                    تليجرام، البحث، الوقت، التنسيق، الكاش
tmp/sanitizeText.js       أداة تنظيف نص
PRIVACY.html, TERMS.html  صفحتا الخصوصية والاستخدام
```

## الترخيص

MIT. راجع `LICENSE`.

---

# Al-Ashbagi

A bilingual herb-database Telegram bot, built on Cloudflare Workers from a phone, and stopped before launch.

## What it is

Al-Ashbagi answers a herb name with a structured entry from a local database: Arabic name, Latin name, alternate names, botanical family, traditional use, main compounds, chemical details, a dosage field, safety warnings, contraindications, a field for a stated finding, and a field for a suggested source link. Search matches the Arabic name, the Latin name, an alternate name, the family, or a compound name.

- Bot commands: `/start`, `/help`, `/settime`, `/removetime`, `/shutoff`.
- Consent flow: a user has to accept the privacy and terms pages before using the bot, and the acceptance is stored in KV.
- Scheduled messages: a chronotherapy service sends one message at three Cairo hours (07:00, 14:00, 22:00), and each user sets their own hour offset with `/settime` so the message arrives at their local time.
- An in-worker cache for searches and data, with a short lifetime.
- `/privacy` and `/terms` are served by the same worker, with fallback text read from KV.

The archive holds 87 herbs in `data/herbs.js`.

## How it was built

- Built entirely from a phone.
- On Cloudflare Workers, as ES modules.
- With no external libraries: no npm, no `package.json`, no CDN. It uses only the platform's `fetch` and KV.
- Data lives in JS modules under `data/`; persistent state lives in KV (the consent list, user hour offsets, and message texts).

## Why it is stopped

The project was stopped an hour before launch because its author is not a doctor. The code was ready to go live, but going live would mean people taking health information from a bot, and the author has neither the standing nor the qualification to offer that, and feared someone would act on the information in the wrong way. The decision was that the project would not ship as a product, and that the code would be published as an educational artifact instead of being thrown away.

## Notice

This project is educational. It is not a medical reference, its content is not medical advice, and no health decision should rest on it. The entries were gathered from public sources during development and may be incomplete, outdated, or wrong. Anyone who reads or runs this code is responsible for how they use it.

Each herb carries a suggested PubMed link added by the project's author. Those links need manual review before any use, and the content is not a medical reference.

The sources in the database are unverified. A later review of every link found that most of them do not support the claim they are attached to. The database is an incomplete reference draft, not a medical reference.

## Authorship

The code is its author's own work. DeepSeek helped with the design, and Gemini with gathering and documenting the data.

## Setup

- The bot token comes from an environment variable named `BOT_TOKEN`. No token or key is written into the code.
- A KV namespace bound as `HERBS_DATA`.
- A cron trigger for the scheduled messages.
- A Telegram webhook pointed at the worker's address.
- `config.js` still holds the original worker address and the channel and group links; change them before any run.

## Files

```
worker.js                 entry point: webhook, GET pages, scheduled
config.js                 constants: hours, search links, cache settings
data/herbs.js             herb database (87 herbs)
data/chemicals.js         compound dictionary
data/chrono.js            scheduled message texts
handlers/                 commands, consent, search, herb formatting
services/                 cache, data loading, chronotherapy
utils/                    telegram, search, time, formatting, cache
tmp/sanitizeText.js       text cleanup helper
PRIVACY.html, TERMS.html  privacy and terms pages
```

## License

MIT. See `LICENSE`.
