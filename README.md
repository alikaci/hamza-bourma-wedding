# دعوة زفاف عائلة حمزة بورمة — Famille Hamza Bourma

موقع دعوة زفاف إلكتروني ثنائي اللغة (العربية والفرنسية) بتصميم ملكي بألوان الكحلي والعاجي والذهبي.

## رابط المعاينة المباشرة (GitHub Pages)
- https://alikaci.github.io/hamza-bourma-wedding/

## تفاصيل الحفل
- **الدعوة:** دعوة عائلة حمزة بورمة — *Famille Hamza Bourma*
- **التاريخ:** الجمعة 8 جانفي 2027 — *Le Vendredi 8 janvier 2027*
- **التوقيت:** الساعة الثالثة مساءً (`15h00`)
- **المكان:** قاعة إيمان الذهبية (*Iman D'or*)، درارية، طريق سبالة (*Draria, Route de Sebala*)
- **الموقع على Google Maps:** https://maps.app.goo.gl/ox5CwoiTQB13AG9A7?g_st=aw

## الميزات
- تصميم فاخر متجاوب بالكامل (الهاتف، اللوحي، والحاسوب) باتجاه `RTL` مع نصوص فرنسية `LTR`.
- عدّ تنازلي مباشر حتى موعد الحفل بتوقيت الجزائر (`UTC+1`).
- معرض صور عالية الجودة مع نافذة تكبير (`<dialog>`) تدعم الإغلاق بالنقر خارجها أو زر `Esc`.
- تأثيرات بصرية لطيفة (فوانيس متمايلة، جزيئات ذهبية، وانتقالات تمرير) مع زر لإيقاف/تشغيل التأثيرات.
- زر مباشر للوصول إلى قاعة الحفلات عبر خرائط Google ونسخ العنوان.
- تحميل ملف التقويم (`.ics`) لإضافة الموعد بضغطة واحدة.
- زر مشاركة الدعوة ووسوم Open Graph لظهور معاينة جميلة عند إرسال الرابط.

## الربط بـ Cloudflare Pages
1. افتح لوحة تحكم **Cloudflare** ثم انتقل إلى **Workers & Pages > Create > Pages > Connect to Git**.
2. اختر مستودع `alikaci/hamza-bourma-wedding` وفرع `main`.
3. اضبط إعدادات البناء كما يلي:
   - **Framework preset:** `None`
   - **Build command:** *(اتركه فارغاً)*
   - **Build output directory:** `.` (أو `/` حسب الواجهة)
4. اضغط **Save and Deploy** — وسيتم تحديث الموقع تلقائياً مع كل `push` جديد على GitHub.

---

## English Summary
Static, zero-build bilingual (Arabic RTL / French) wedding invitation site for **Famille Hamza Bourma**, built with Vanilla HTML, CSS, and JavaScript using relative asset paths so it runs identically on GitHub Pages, Cloudflare Pages, or any static host.
