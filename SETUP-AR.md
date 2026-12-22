# تشغيل Ruzcord Web (PWA) مجاناً 24/7 بدون بطاقة بنكية

هذا الموقع يعمل **على كل الأجهزة (آيفون، أندرويد، ويندوز، ماك)** برابط واحد ثابت، ويشتغل **24/7 بدون بطاقة بنكية** مع **تسجيل دخول Google جاهز** وحفظ الرسائل والأصدقاء والصور للأبد!

## الخطوة 1: إنشاء مشروع Firebase المجاني (3 دقائق — بدون بطاقة)
1. افتح [console.firebase.google.com](https://console.firebase.google.com/) وسجّل دخولك بـ Google.
2. اضغط **Create a project** (لا تحتاج تفعيل Billing ولا بطاقة بنكية).
3. من القائمة الجانبية ادخل **Build → Authentication → Get started**:
   * فعّل **Google** (ضغطة زر + اختر بريدك واضغط Save).
   * فعّل **Email/Password**.
4. من القائمة الجانبية ادخل **Build → Firestore Database → Create database** (اختر وضع Production أو Test).
   * في تبويب **Rules** الصق محتوى ملف `firestore.rules` واضغط **Publish**.
5. اضغط أيقونة الترس ⚙ (**Project settings**) ← أسفل الصفحة اضغط أيقونة الويب **`</>`** وسجّل التطبيق.
6. انسخ بيانات `firebaseConfig` والصقها داخل ملف **`config.js`**.

## الخطوة 2: نشر الموقع برابط دائم مجاني (2 دقيقة)
اختر أي استضافة ثابتة مجانية 100% بدون بطاقة:
* **Cloudflare Pages** (الأسرع عالمياً): ارفع المجلد على GitHub واربطه بـ Pages (بدون أمر build!).
* **GitHub Pages**: ارفع المجلد في مستودع ثم فعّل **Settings → Pages → main branch**.

*(بعد الحصول على الرابط، أضف الدومين في Firebase → Authentication → Settings → **Authorized domains** حتى يعمل زر تسجيل Google عليه!)*

## تثبيته كتطبيق على الهاتف والكمبيوتر (PWA)
* **أندرويد / كمبيوتر (Chrome / Edge):** افتح الرابط ← اضغط أيقونة **تثبيت التطبيق** (أو من الإعدادات داخل الموقع).
* **آيفون (Safari):** افتح الرابط ← اضغط زر **المشاركة (Share)** ← **Add to Home Screen**.
