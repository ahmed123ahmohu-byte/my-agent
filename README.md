# Goblin AI Agent

Goblin هو Agent محلي بدون أي API خارجي، مبني كمنصة ويب احترافية بواجهة دردشة، نظام ذاكرة سياقية، أوضاع شخصية متعددة، ونظام XP.

## المزايا
- واجهة Chat حديثة + Dark Mode.
- تسجيل دخول محلي (Local-only).
- حفظ المحادثات والملف الشخصي في LocalStorage.
- AI Engine داخلي (Rule-based + Context Processor).
- أوضاع: Expert / Political Analyst / Best Friend.
- تحليل مشاعر المستخدم + Mood System.
- توليد أكواد ضخمة (+2000 سطر) عند الطلب.
- شاشة تقسيم: دردشة + Code/Preview مع Loading احترافي.

## بنية المشروع
- `core/`: الأنواع الأساسية.
- `ai_engine/`: محرك الذكاء والتحليل والتوليد.
- `personality/`: سلوك ونبرة جوبلن.
- `memory/`: إدارة الذاكرة والسياق.
- `ui/`: hook إدارة الحالة.
- `utils/`: وظائف مساعدة.
- `server/`: خادم Express محلي (اختياري).
- `tests/`: اختبارات Vitest.

## التشغيل محليًا
```bash
npm install
npm run dev
```

## تشغيل الخادم المحلي
```bash
npm run server
```

## الاختبارات والبناء
```bash
npm test
npm run build
```

## النشر التلقائي
تم إعداد GitHub Actions في `.github/workflows/deploy.yml` ليقوم بـ:
1. تثبيت الاعتمادات
2. تشغيل الاختبارات
3. بناء المشروع
4. النشر على GitHub Pages

## تطوير النموذج لاحقًا
- استبدال المحرك rule-based بـ Local LLM مثل `llama.cpp` عبر binding محلي.
- إضافة قاعدة معرفة محلية (SQLite + embeddings محلية).
- تحسين التخصيص باستخدام ملفات شخصية متعددة للمستخدم.

## إضافة نموذج أقوى مستقبلًا
1. دمج Local inference server.
2. تعديل `ai_engine/engine.ts` ليوجه الطلبات إلى inference layer.
3. الحفاظ على memory/personality layers كما هي لضمان استمرارية شخصية Goblin.
