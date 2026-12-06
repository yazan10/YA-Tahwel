(() => {
  const strings = {
    ar: {
      title: "YA Tahwel — تنزيل التطبيقات", description: "حمّل YA Tahwel لأندرويد وويندوز ولينكس. تنزيل مباشر وخطوات التثبيت بالعربية والإنجليزية والعبرية والروسية والتركية.",
      brand_sub: "منصة التطبيقات", language_label: "لغة الموقع", nav_downloads: "التنزيلات", nav_help: "مساعدة التثبيت", nav_source: "المصدر", nav_cta: "حمّل التطبيق",
      eyebrow: "الإصدار 1.2.0 متاح الآن", hero_line1: "تطبيقاتك،", hero_line2: "في مكان واحد.", hero_lead: "نزّل YA Tahwel مباشرةً على جهازك. اختر نظام التشغيل لتحصل على ملف التثبيت المناسب، مع روابط واضحة ومباشرة من GitHub.", hero_download: "اختر نظامك وحمّل", hero_release: "عرض تفاصيل الإصدار", hero_note: "تنزيل مجاني · ملفات الإصدار مستضافة على GitHub",
      showcase_label: "شعار YA Tahwel", chip_platforms: "ويندوز · أندرويد · لينكس", chip_direct: "روابط تنزيل مباشرة", trust_label: "معلومات التطبيق", trust_source: "المصدر والملفات على GitHub", trust_version: "إصدار واحد لكل المنصات", trust_format: "اختر الصيغة المناسبة لجهازك",
      downloads_kicker: "التنزيلات", downloads_title: "اختر نظام التشغيل", downloads_intro: "تبدأ عملية التنزيل من صفحة الإصدار الرسمي على GitHub.", win_badge: "موصى به", win_sub: "ويندوز 10 و11 · 64-bit", win_desc: "ملف MSI يثبت التطبيق لحسابك ويضيف اختصارًا في قائمة ابدأ. أزله من إعدادات ويندوز أو من ملف الإلغاء المرفق.", download_msi: "تنزيل MSI", instant_install: "تثبيت مباشر",
      android_badge: "ملف واحد", android_sub: "نسخة شاملة · ARM وx86", android_desc: "ملف APK موحّد لمعظم هواتف وأجهزة أندرويد. نزّله ثم افتحه على هاتفك لإكمال التثبيت.", download_apk: "تنزيل APK", linux_badge: "يدعم Kali", linux_sub: "Debian / Ubuntu · x86_64", linux_desc: "اختر حزمة DEB للتثبيت المعتاد على Kali وDebian، أو AppImage لتشغيل التطبيق من ملف واحد.", download_deb: "تنزيل DEB",
      extras_title: "نسخ إضافية", extras_desc: "معماريات وصيغ أخرى متاحة في نفس الإصدار.", uninstall_title: "إلغاء تثبيت Windows", uninstall_desc: "ملف مساعد بصيغة CMD", uninstall_aria: "تنزيل ملف إلغاء تثبيت ويندوز", checksum_title: "بصمات SHA-256", checksum_desc: "تحقق من سلامة ملفات التنزيل", checksum_aria: "تنزيل بصمات التحقق",
      guide_kicker: "خطوات بسيطة", guide_title: "بعد ما تختار النسخة", guide_intro: "ملفات التنزيل تأتي مباشرة من صفحة إصدارات المشروع. اتبع الخطوات المناسبة لجهازك.", step1_title: "نزّل الملف المناسب", step1_text: "Windows: MSI · Android: APK · Kali/Linux: DEB أو AppImage.", step2_title: "افتح الملف", step2_text: "اتبع خطوات التثبيت التي تظهر على جهازك. قد يحتاج أندرويد السماح بالتثبيت من مصدر الملف.", step3_title: "لإزالة تطبيق Windows", step3_text: "استخدم إعدادات التطبيقات في Windows، أو اختصار الإزالة من قائمة ابدأ، أو ملف CMD المرفق.",
      source_title: "الكود المصدري متاح على GitHub", source_desc: "تصفح الملفات وسجل التغييرات أو أرسل اقتراحًا للمشروع.", source_button: "فتح المستودع", copyright: "© 2026 YA Tahwel · جميع الحقوق محفوظة لمؤلفي المشروع.", footer_links: "روابط إضافية", footer_release: "الإصدار الحالي", footer_license: "الرخصة", footer_support: "الدعم والملاحظات"
    },
    en: {
      title: "YA Tahwel — App downloads", description: "Download YA Tahwel for Android, Windows, and Linux. Get direct downloads and clear installation steps in five languages.",
      brand_sub: "APP DOWNLOADS", language_label: "Site language", nav_downloads: "Downloads", nav_help: "Installation help", nav_source: "Source", nav_cta: "Get the app",
      eyebrow: "Version 1.2.0 is available", hero_line1: "Your apps,", hero_line2: "all in one place.", hero_lead: "Download YA Tahwel directly to your device. Choose your operating system for the right installer, with clear links hosted on GitHub.", hero_download: "Choose your system", hero_release: "View release details", hero_note: "Free download · Release files hosted on GitHub",
      showcase_label: "YA Tahwel app mark", chip_platforms: "Windows · Android · Linux", chip_direct: "Direct download links", trust_label: "App information", trust_source: "Source and files on GitHub", trust_version: "One release for every platform", trust_format: "Choose the format for your device",
      downloads_kicker: "DOWNLOADS", downloads_title: "Choose your operating system", downloads_intro: "Downloads come directly from the official GitHub release.", win_badge: "RECOMMENDED", win_sub: "Windows 10 and 11 · 64-bit", win_desc: "The MSI installs the app for your account and adds a Start menu shortcut. Uninstall it from Windows Settings or use the included helper.", download_msi: "Download MSI", instant_install: "Easy install",
      android_badge: "ONE FILE", android_sub: "Universal · ARM and x86", android_desc: "One APK works on most Android phones and devices. Download it, then open it on your phone to finish installation.", download_apk: "Download APK", linux_badge: "KALI READY", linux_sub: "Debian / Ubuntu · x86_64", linux_desc: "Choose the DEB package for Kali and Debian, or AppImage to run the app from a single file.", download_deb: "Download DEB",
      extras_title: "More downloads", extras_desc: "Other architectures and formats in this release.", uninstall_title: "Windows uninstaller", uninstall_desc: "Helper file · CMD", uninstall_aria: "Download the Windows uninstall helper", checksum_title: "SHA-256 checksums", checksum_desc: "Verify your downloaded files", checksum_aria: "Download checksums",
      guide_kicker: "QUICK GUIDE", guide_title: "After choosing a download", guide_intro: "Files download directly from the project release page. Follow the steps for your device.", step1_title: "Download the right file", step1_text: "Windows: MSI · Android: APK · Kali/Linux: DEB or AppImage.", step2_title: "Open the file", step2_text: "Follow the setup prompts. Android may ask you to allow installation from this file source.", step3_title: "Uninstall on Windows", step3_text: "Use Windows Settings, the Start menu uninstall shortcut, or the included CMD helper.",
      source_title: "Browse the source on GitHub", source_desc: "Explore the code, review changes, or suggest an improvement.", source_button: "Open repository", copyright: "© 2026 YA Tahwel · Project authors retain their rights.", footer_links: "More links", footer_release: "Current release", footer_license: "License", footer_support: "Support and feedback"
    },
    he: {
      title: "YA Tahwel — הורדת אפליקציות", description: "הורידו את YA Tahwel ל-Android, ל-Windows ול-Linux. הורדות ישירות והוראות התקנה בחמש שפות.",
      brand_sub: "הורדת אפליקציות", language_label: "שפת האתר", nav_downloads: "הורדות", nav_help: "עזרה בהתקנה", nav_source: "קוד מקור", nav_cta: "הורדת האפליקציה",
      eyebrow: "גרסה 1.2.0 זמינה עכשיו", hero_line1: "האפליקציות שלכם,", hero_line2: "במקום אחד.", hero_lead: "הורידו את YA Tahwel ישירות למכשיר. בחרו מערכת הפעלה וקבלו את קובץ ההתקנה המתאים, עם קישורים ישירים מ-GitHub.", hero_download: "בחירת מערכת והורדה", hero_release: "פרטי הגרסה", hero_note: "הורדה בחינם · קובצי הגרסה מאוחסנים ב-GitHub",
      showcase_label: "סמל האפליקציה YA Tahwel", chip_platforms: "Windows · Android · Linux", chip_direct: "קישורי הורדה ישירים", trust_label: "פרטי האפליקציה", trust_source: "קוד המקור והקבצים ב-GitHub", trust_version: "גרסה אחת לכל הפלטפורמות", trust_format: "בחרו את הפורמט למכשיר שלכם",
      downloads_kicker: "הורדות", downloads_title: "בחרו מערכת הפעלה", downloads_intro: "ההורדה מתחילה מדף הגרסה הרשמי ב-GitHub.", win_badge: "מומלץ", win_sub: "Windows 10 ו-11 · ‏64 סיביות", win_desc: "קובץ MSI מתקין את האפליקציה לחשבון שלכם ומוסיף קיצור דרך לתפריט התחלה. אפשר להסיר דרך הגדרות Windows או בעזרת הקובץ המצורף.", download_msi: "הורדת MSI", instant_install: "התקנה פשוטה",
      android_badge: "קובץ אחד", android_sub: "גרסה אוניברסלית · ARM ו-x86", android_desc: "קובץ APK אחד מתאים לרוב מכשירי Android. הורידו אותו ופתחו בטלפון כדי להשלים את ההתקנה.", download_apk: "הורדת APK", linux_badge: "תומך Kali", linux_sub: "Debian / Ubuntu · ‏x86_64", linux_desc: "בחרו בחבילת DEB להתקנה ב-Kali וב-Debian, או ב-AppImage להפעלה מקובץ יחיד.", download_deb: "הורדת DEB",
      extras_title: "הורדות נוספות", extras_desc: "ארכיטקטורות ופורמטים נוספים בגרסה הזאת.", uninstall_title: "הסרת התקנה ב-Windows", uninstall_desc: "קובץ עזר · CMD", uninstall_aria: "הורדת קובץ העזר להסרת Windows", checksum_title: "סכומי ביקורת SHA-256", checksum_desc: "בדקו שקובצי ההורדה תקינים", checksum_aria: "הורדת סכומי ביקורת",
      guide_kicker: "מדריך קצר", guide_title: "אחרי בחירת הגרסה", guide_intro: "הקבצים יורדים ישירות מדף הגרסאות של הפרויקט. פעלו לפי השלבים למכשיר שלכם.", step1_title: "הורידו את הקובץ המתאים", step1_text: "Windows: MSI · Android: APK · Kali/Linux: ‏DEB או AppImage.", step2_title: "פתחו את הקובץ", step2_text: "פעלו לפי הוראות ההתקנה. Android עשוי לבקש אישור להתקנה ממקור הקובץ.", step3_title: "הסרה ב-Windows", step3_text: "השתמשו בהגדרות Windows, בקיצור ההסרה בתפריט התחלה או בקובץ CMD המצורף.",
      source_title: "קוד המקור זמין ב-GitHub", source_desc: "עיינו בקוד ובהיסטוריית השינויים או שלחו הצעה לפרויקט.", source_button: "פתיחת המאגר", copyright: "© 2026 YA Tahwel · הזכויות שמורות ליוצרי הפרויקט.", footer_links: "קישורים נוספים", footer_release: "הגרסה הנוכחית", footer_license: "רישיון", footer_support: "תמיכה ומשוב"
    },
    ru: {
      title: "YA Tahwel — загрузка приложений", description: "Скачайте YA Tahwel для Android, Windows и Linux. Прямые ссылки и понятные инструкции по установке на пяти языках.",
      brand_sub: "ЗАГРУЗКИ ПРИЛОЖЕНИЙ", language_label: "Язык сайта", nav_downloads: "Загрузки", nav_help: "Помощь с установкой", nav_source: "Исходный код", nav_cta: "Скачать приложение",
      eyebrow: "Версия 1.2.0 уже доступна", hero_line1: "Ваши приложения,", hero_line2: "в одном месте.", hero_lead: "Скачайте YA Tahwel прямо на устройство. Выберите операционную систему, чтобы получить подходящий установщик. Файлы размещены на GitHub.", hero_download: "Выбрать систему и скачать", hero_release: "Подробнее о выпуске", hero_note: "Бесплатно · Файлы выпуска размещены на GitHub",
      showcase_label: "Значок приложения YA Tahwel", chip_platforms: "Windows · Android · Linux", chip_direct: "Прямые ссылки на скачивание", trust_label: "Информация о приложении", trust_source: "Исходный код и файлы на GitHub", trust_version: "Один выпуск для всех платформ", trust_format: "Выберите формат для своего устройства",
      downloads_kicker: "ЗАГРУЗКИ", downloads_title: "Выберите операционную систему", downloads_intro: "Загрузка начинается со страницы официального выпуска на GitHub.", win_badge: "РЕКОМЕНДУЕМ", win_sub: "Windows 10 и 11 · 64-разрядная версия", win_desc: "MSI устанавливает приложение для вашей учётной записи и добавляет ярлык в меню «Пуск». Удалите его в настройках Windows или с помощью приложенного файла.", download_msi: "Скачать MSI", instant_install: "Простая установка",
      android_badge: "ОДИН ФАЙЛ", android_sub: "Универсальная версия · ARM и x86", android_desc: "Один APK подходит для большинства устройств Android. Скачайте и откройте файл на телефоне, чтобы завершить установку.", download_apk: "Скачать APK", linux_badge: "ДЛЯ KALI", linux_sub: "Debian / Ubuntu · x86_64", linux_desc: "Для Kali и Debian выберите пакет DEB, а для запуска из одного файла — AppImage.", download_deb: "Скачать DEB",
      extras_title: "Другие загрузки", extras_desc: "Другие архитектуры и форматы этого выпуска.", uninstall_title: "Удаление в Windows", uninstall_desc: "Вспомогательный файл · CMD", uninstall_aria: "Скачать файл удаления для Windows", checksum_title: "Контрольные суммы SHA-256", checksum_desc: "Проверьте целостность загруженных файлов", checksum_aria: "Скачать контрольные суммы",
      guide_kicker: "КРАТКОЕ РУКОВОДСТВО", guide_title: "После выбора версии", guide_intro: "Файлы загружаются со страницы выпусков проекта. Следуйте инструкции для своего устройства.", step1_title: "Скачайте нужный файл", step1_text: "Windows: MSI · Android: APK · Kali/Linux: DEB или AppImage.", step2_title: "Откройте файл", step2_text: "Следуйте инструкциям установщика. Android может запросить разрешение на установку из этого источника.", step3_title: "Удаление в Windows", step3_text: "Используйте настройки Windows, ярлык удаления в меню «Пуск» или приложенный CMD-файл.",
      source_title: "Исходный код на GitHub", source_desc: "Изучайте файлы и историю изменений или предложите улучшение.", source_button: "Открыть репозиторий", copyright: "© 2026 YA Tahwel · Права принадлежат авторам проекта.", footer_links: "Дополнительные ссылки", footer_release: "Текущий выпуск", footer_license: "Лицензия", footer_support: "Поддержка и отзывы"
    },
    tr: {
      title: "YA Tahwel — uygulama indirmeleri", description: "YA Tahwel'i Android, Windows ve Linux için indirin. Beş dilde doğrudan indirme bağlantıları ve kurulum yönergeleri.",
      brand_sub: "UYGULAMA İNDİRMELERİ", language_label: "Site dili", nav_downloads: "İndirmeler", nav_help: "Kurulum yardımı", nav_source: "Kaynak kodu", nav_cta: "Uygulamayı indir",
      eyebrow: "1.2.0 sürümü şimdi kullanılabilir", hero_line1: "Uygulamalarınız,", hero_line2: "tek bir yerde.", hero_lead: "YA Tahwel'i cihazınıza doğrudan indirin. Uygun yükleyiciyi almak için işletim sisteminizi seçin. Dosyalar GitHub'da barındırılır.", hero_download: "Sisteminizi seçin", hero_release: "Sürüm ayrıntıları", hero_note: "Ücretsiz indirme · Sürüm dosyaları GitHub'da",
      showcase_label: "YA Tahwel uygulama simgesi", chip_platforms: "Windows · Android · Linux", chip_direct: "Doğrudan indirme bağlantıları", trust_label: "Uygulama bilgileri", trust_source: "Kaynak kodu ve dosyalar GitHub'da", trust_version: "Tüm platformlar için tek sürüm", trust_format: "Cihazınıza uygun biçimi seçin",
      downloads_kicker: "İNDİRMELER", downloads_title: "İşletim sisteminizi seçin", downloads_intro: "İndirme, GitHub'daki resmî sürüm sayfasından başlar.", win_badge: "ÖNERİLEN", win_sub: "Windows 10 ve 11 · 64 bit", win_desc: "MSI, uygulamayı hesabınıza yükler ve Başlat menüsüne kısayol ekler. Windows Ayarları'ndan veya ekli kaldırma dosyasıyla kaldırabilirsiniz.", download_msi: "MSI indir", instant_install: "Kolay kurulum",
      android_badge: "TEK DOSYA", android_sub: "Evrensel sürüm · ARM ve x86", android_desc: "Tek APK, çoğu Android telefon ve cihazda çalışır. Dosyayı indirip kurulumu tamamlamak için telefonunuzda açın.", download_apk: "APK indir", linux_badge: "KALI DESTEĞİ", linux_sub: "Debian / Ubuntu · x86_64", linux_desc: "Kali ve Debian'a kurmak için DEB paketini, tek dosyadan çalıştırmak için AppImage'ı seçin.", download_deb: "DEB indir",
      extras_title: "Diğer indirmeler", extras_desc: "Bu sürümdeki diğer mimariler ve biçimler.", uninstall_title: "Windows kaldırma aracı", uninstall_desc: "Yardımcı dosya · CMD", uninstall_aria: "Windows kaldırma aracını indir", checksum_title: "SHA-256 sağlama toplamları", checksum_desc: "İndirilen dosyaların bütünlüğünü doğrulayın", checksum_aria: "Sağlama toplamlarını indir",
      guide_kicker: "KISA KILAVUZ", guide_title: "İndirdikten sonra", guide_intro: "Dosyalar projenin sürüm sayfasından doğrudan indirilir. Cihazınız için adımları izleyin.", step1_title: "Doğru dosyayı indirin", step1_text: "Windows: MSI · Android: APK · Kali/Linux: DEB veya AppImage.", step2_title: "Dosyayı açın", step2_text: "Kurulum yönergelerini izleyin. Android, bu kaynaktan yüklemeye izin vermenizi isteyebilir.", step3_title: "Windows'tan kaldırma", step3_text: "Windows Ayarları'nı, Başlat menüsündeki kaldırma kısayolunu veya ekli CMD dosyasını kullanın.",
      source_title: "Kaynak kodu GitHub'da", source_desc: "Dosyalara ve değişiklik geçmişine göz atın ya da projeye öneri gönderin.", source_button: "Depoyu aç", copyright: "© 2026 YA Tahwel · Tüm hakları proje yazarlarına aittir.", footer_links: "Ek bağlantılar", footer_release: "Geçerli sürüm", footer_license: "Lisans", footer_support: "Destek ve geri bildirim"
    }
  };

  const rtlLanguages = new Set(["ar", "he"]);
  const supportedLanguages = Object.keys(strings);
  const selector = document.getElementById("language");

  function setLanguage(requested) {
    const language = supportedLanguages.includes(requested) ? requested : "ar";
    const words = strings[language];
    document.documentElement.lang = language;
    document.documentElement.dir = rtlLanguages.has(language) ? "rtl" : "ltr";
    document.title = words.title;
    document.querySelector('meta[name="description"]').content = words.description;
    document.querySelector('meta[property="og:title"]').content = words.title;
    document.querySelector('meta[property="og:description"]').content = words.description;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = words[element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const value = words[element.dataset.i18nAria];
      if (value !== undefined) element.setAttribute("aria-label", value);
    });
    selector.value = language;
    try { localStorage.setItem("ya-tahwel-language", language); } catch (_) {}
    try {
      const url = new URL(location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", language);
        history.replaceState(null, "", url);
      }
    } catch (_) {}
  }

  let language = new URLSearchParams(location.search).get("lang");
  if (!supportedLanguages.includes(language)) {
    try { language = localStorage.getItem("ya-tahwel-language"); } catch (_) {}
  }
  if (!supportedLanguages.includes(language)) {
    const browserLanguage = (navigator.language || "ar").split("-")[0].toLowerCase();
    language = supportedLanguages.includes(browserLanguage) ? browserLanguage : "ar";
  }
  selector.addEventListener("change", () => setLanguage(selector.value));
  setLanguage(language);
})();
