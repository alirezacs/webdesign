کافه کلاژه - نسخه Luxury با پالت قهوه‌ای و کرم
منوی مشتری و پنل سفارش‌ها

ساختار فایل‌ها:
- index.html: منوی مشتری (مناسب موبایل)
- admin.html: پنل مدیریت (مناسب کامپیوتر)
- style.css: طراحی واکنش‌گرا
- app.js: سبد خرید و ثبت سفارش
- admin.js: ورود مدیر و نمایش زنده سفارش‌ها
- firebase-config.js: تنظیمات اتصال Firebase
- database.rules.json: قوانین امنیتی دیتابیس

راه‌اندازی:
1) در Firebase Console یک پروژه بساز.
2) از بخش Build > Realtime Database یک دیتابیس ایجاد کن.
3) از Project settings > Your apps یک Web App بساز و مقادیر config را در firebase-config.js جایگزین کن.
4) از Build > Authentication > Sign-in method، گزینه Email/Password را فعال کن.
5) از Authentication > Users یک حساب برای مدیر کافه بساز.
6) در database.rules.json مقدار ADMIN_EMAIL_HERE را با ایمیل دقیق مدیر جایگزین کن و قوانین را در Realtime Database > Rules منتشر کن.
7) فایل‌ها را روی یک هاست HTTPS قرار بده. هر دو صفحه باید از یک دامنه/هاست استفاده کنند.
8) لینک index.html را برای مشتری‌ها با QR Code به اشتراک بگذار و admin.html را روی کامپیوتر مغازه باز کن.

نکات:
- این پروژه برای شروع است؛ اطلاعات Firebase را محرمانه فرض نکن. امنیت اصلی با Authentication و Database Rules اعمال می‌شود.
- قیمت‌ها و محصولات نمونه هستند؛ نام، توضیحات و قیمت‌ها را در آرایه menu داخل app.js تغییر بده.
- تا وقتی تنظیمات Firebase کامل نشود، سفارش‌ها بین دو دستگاه منتقل نمی‌شوند.
- اگر Firebase Console در شبکه شما در دسترس نیست، باید از یک سرویس بک‌اند قابل‌دسترسی دیگر استفاده کنیم.
