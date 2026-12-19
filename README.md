# Unique Discord Bot

هر ریپو یا ریلیز جدید سازمان `UniqueProject-X` رو (همون چیزی که تو تب «یونیک» سایت میاد) با Embed تو دیسکورد اعلام می‌کنه.
کامل روی GitHub Actions اجرا می‌شه؛ به هاست و سایت وابسته نیست.

## راه‌اندازی
1. این پوشه رو به‌صورت یه ریپوی **Public** تو گیت‌هاب بساز (مثلاً `UniqueProject-X/unique-discord-bot`). پابلیک بودنش Actions رو رایگان و نامحدود می‌کنه.
2. تو دیسکورد: Edit Channel → Integrations → Webhooks → New Webhook → Copy Webhook URL
3. ریپو → Settings → Secrets and variables → Actions → New repository secret:
   - `DISCORD_WEBHOOK_URL` = لینک وب‌هوک (الزامی)
   - `DISCORD_ROLE_ID` = آیدی رول برای منشن (اختیاری)
4. تب Actions → «Unique Discord Notify» → Run workflow → تیک `test` رو بزن. باید پیام «Unique Bot connected» بیاد.
5. **ارسال همه‌ی ریپوهای فعلی:** Run workflow با تیک `backfill` → اول یه پیام معرفی (تعداد ریپو، ستاره، فورک)، بعد یه کارت برای هر ریپو، آخرش جمع‌بندی. فقط یک‌بار بزن (حدود ۱ دقیقه طول می‌کشه). از اون به بعد هر ۱۵ دقیقه فقط موارد جدید می‌رن.
   (اگه backfill نزنی، اجرای عادی اول ریپوهای فعلی رو بی‌صدا ثبت می‌کنه.)

ارسال دوباره‌ی یه ریپو: Run workflow → فیلد `resend` = اسم ریپو.
متن فارسی ریپوها از `overrides.json` میاد؛ برای ریپوی جدید اگه نذاشتی، توضیح About خود گیت‌هاب نمایش داده می‌شه.
