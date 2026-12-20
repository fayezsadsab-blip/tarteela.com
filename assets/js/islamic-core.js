/* ==========================================================================
   Tarteela Islamic Core — Local Prayer Times (adhan.js) & Umm Al-Qura Engine
   Zero external API calls · 100% client-side · Bilingual (AR / EN)
   ========================================================================== */
(function (global) {
  "use strict";

  var CITIES = [
    // Saudi Arabia (Makkah default #1)
    { id: "makkah", ar: "مكة المكرمة", en: "Makkah", cAr: "السعودية", cEn: "Saudi Arabia", lat: 21.4225, lng: 39.8262, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "madinah", ar: "المدينة المنورة", en: "Madinah", cAr: "السعودية", cEn: "Saudi Arabia", lat: 24.4672, lng: 39.6111, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "riyadh", ar: "الرياض", en: "Riyadh", cAr: "السعودية", cEn: "Saudi Arabia", lat: 24.7136, lng: 46.6753, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "jeddah", ar: "جدة", en: "Jeddah", cAr: "السعودية", cEn: "Saudi Arabia", lat: 21.4858, lng: 39.1925, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "dammam", ar: "الدمام", en: "Dammam", cAr: "السعودية", cEn: "Saudi Arabia", lat: 26.4207, lng: 50.0888, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "khobar", ar: "الخبر", en: "Al Khobar", cAr: "السعودية", cEn: "Saudi Arabia", lat: 26.2172, lng: 50.1971, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "dhahran", ar: "الظهران", en: "Dhahran", cAr: "السعودية", cEn: "Saudi Arabia", lat: 26.2361, lng: 50.0393, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "jubail", ar: "الجبيل", en: "Jubail", cAr: "السعودية", cEn: "Saudi Arabia", lat: 27.0174, lng: 49.6225, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "alahsa", ar: "الأحساء", en: "Al-Ahsa", cAr: "السعودية", cEn: "Saudi Arabia", lat: 25.3833, lng: 49.5833, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "taif", ar: "الطائف", en: "Taif", cAr: "السعودية", cEn: "Saudi Arabia", lat: 21.2703, lng: 40.4158, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "abha", ar: "أبها", en: "Abha", cAr: "السعودية", cEn: "Saudi Arabia", lat: 18.2164, lng: 42.5053, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "khamis", ar: "خميس مشيط", en: "Khamis Mushait", cAr: "السعودية", cEn: "Saudi Arabia", lat: 18.306, lng: 42.7297, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "tabuk", ar: "تبوك", en: "Tabuk", cAr: "السعودية", cEn: "Saudi Arabia", lat: 28.3838, lng: 36.555, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "buraidah", ar: "بريدة", en: "Buraidah", cAr: "السعودية", cEn: "Saudi Arabia", lat: 26.326, lng: 43.975, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "unaizah", ar: "عنيزة", en: "Unaizah", cAr: "السعودية", cEn: "Saudi Arabia", lat: 26.084, lng: 43.9935, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "hail", ar: "حائل", en: "Ha'il", cAr: "السعودية", cEn: "Saudi Arabia", lat: 27.5114, lng: 41.7208, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "najran", ar: "نجران", en: "Najran", cAr: "السعودية", cEn: "Saudi Arabia", lat: 17.4933, lng: 44.1277, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "jazan", ar: "جازان", en: "Jazan", cAr: "السعودية", cEn: "Saudi Arabia", lat: 16.8892, lng: 42.5511, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "albaha", ar: "الباحة", en: "Al Baha", cAr: "السعودية", cEn: "Saudi Arabia", lat: 20.0129, lng: 41.4677, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "sakaka", ar: "سكاكا", en: "Sakaka", cAr: "السعودية", cEn: "Saudi Arabia", lat: 29.9697, lng: 40.2064, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "arar", ar: "عرعر", en: "Arar", cAr: "السعودية", cEn: "Saudi Arabia", lat: 30.9753, lng: 41.0381, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "yanbu", ar: "ينبع", en: "Yanbu", cAr: "السعودية", cEn: "Saudi Arabia", lat: 24.0895, lng: 38.0618, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "hafar", ar: "حفر الباطن", en: "Hafar Al-Batin", cAr: "السعودية", cEn: "Saudi Arabia", lat: 28.4328, lng: 45.9708, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "alkharj", ar: "الخرج", en: "Al-Kharj", cAr: "السعودية", cEn: "Saudi Arabia", lat: 24.1556, lng: 47.312, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "alula", ar: "العلا", en: "AlUla", cAr: "السعودية", cEn: "Saudi Arabia", lat: 26.6084, lng: 37.9232, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "bisha", ar: "بيشة", en: "Bisha", cAr: "السعودية", cEn: "Saudi Arabia", lat: 20.0005, lng: 42.6052, tz: "Asia/Riyadh", method: "UmmAlQura" },
    { id: "qatif", ar: "القطيف", en: "Qatif", cAr: "السعودية", cEn: "Saudi Arabia", lat: 26.5196, lng: 50.0115, tz: "Asia/Riyadh", method: "UmmAlQura" },

    // GCC
    { id: "dubai", ar: "دبي", en: "Dubai", cAr: "الإمارات", cEn: "UAE", lat: 25.2048, lng: 55.2708, tz: "Asia/Dubai", method: "Dubai" },
    { id: "abudhabi", ar: "أبوظبي", en: "Abu Dhabi", cAr: "الإمارات", cEn: "UAE", lat: 24.4539, lng: 54.3773, tz: "Asia/Dubai", method: "Dubai" },
    { id: "sharjah", ar: "الشارقة", en: "Sharjah", cAr: "الإمارات", cEn: "UAE", lat: 25.3463, lng: 55.4209, tz: "Asia/Dubai", method: "Dubai" },
    { id: "kuwait", ar: "الكويت", en: "Kuwait City", cAr: "الكويت", cEn: "Kuwait", lat: 29.3759, lng: 47.9774, tz: "Asia/Kuwait", method: "Kuwait" },
    { id: "doha", ar: "الدوحة", en: "Doha", cAr: "قطر", cEn: "Qatar", lat: 25.2854, lng: 51.531, tz: "Asia/Qatar", method: "Qatar" },
    { id: "manama", ar: "المنامة", en: "Manama", cAr: "البحرين", cEn: "Bahrain", lat: 26.2285, lng: 50.586, tz: "Asia/Bahrain", method: "UmmAlQura" },
    { id: "muscat", ar: "مسقط", en: "Muscat", cAr: "عُمان", cEn: "Oman", lat: 23.588, lng: 58.3829, tz: "Asia/Muscat", method: "UmmAlQura" },
    { id: "salalah", ar: "صلالة", en: "Salalah", cAr: "عُمان", cEn: "Oman", lat: 17.0151, lng: 54.0924, tz: "Asia/Muscat", method: "UmmAlQura" },

    // Levant, Egypt, Iraq, Yemen, Sudan
    { id: "cairo", ar: "القاهرة", en: "Cairo", cAr: "مصر", cEn: "Egypt", lat: 30.0444, lng: 31.2357, tz: "Africa/Cairo", method: "Egyptian" },
    { id: "alexandria", ar: "الإسكندرية", en: "Alexandria", cAr: "مصر", cEn: "Egypt", lat: 31.2001, lng: 29.9187, tz: "Africa/Cairo", method: "Egyptian" },
    { id: "giza", ar: "الجيزة", en: "Giza", cAr: "مصر", cEn: "Egypt", lat: 30.0131, lng: 31.2089, tz: "Africa/Cairo", method: "Egyptian" },
    { id: "mansoura", ar: "المنصورة", en: "Mansoura", cAr: "مصر", cEn: "Egypt", lat: 31.0409, lng: 31.3785, tz: "Africa/Cairo", method: "Egyptian" },
    { id: "aswan", ar: "أسوان", en: "Aswan", cAr: "مصر", cEn: "Egypt", lat: 24.0889, lng: 32.8998, tz: "Africa/Cairo", method: "Egyptian" },
    { id: "jerusalem", ar: "القدس", en: "Jerusalem", cAr: "فلسطين", cEn: "Palestine", lat: 31.7683, lng: 35.2137, tz: "Asia/Jerusalem", method: "MuslimWorldLeague" },
    { id: "gaza", ar: "غزة", en: "Gaza", cAr: "فلسطين", cEn: "Palestine", lat: 31.5017, lng: 34.4668, tz: "Asia/Gaza", method: "Egyptian" },
    { id: "amman", ar: "عمّان", en: "Amman", cAr: "الأردن", cEn: "Jordan", lat: 31.9454, lng: 35.9284, tz: "Asia/Amman", method: "MuslimWorldLeague" },
    { id: "damascus", ar: "دمشق", en: "Damascus", cAr: "سوريا", cEn: "Syria", lat: 33.5138, lng: 36.2765, tz: "Asia/Damascus", method: "Egyptian" },
    { id: "aleppo", ar: "حلب", en: "Aleppo", cAr: "سوريا", cEn: "Syria", lat: 36.2021, lng: 37.1343, tz: "Asia/Damascus", method: "Egyptian" },
    { id: "beirut", ar: "بيروت", en: "Beirut", cAr: "لبنان", cEn: "Lebanon", lat: 33.8938, lng: 35.5018, tz: "Asia/Beirut", method: "Egyptian" },
    { id: "baghdad", ar: "بغداد", en: "Baghdad", cAr: "العراق", cEn: "Iraq", lat: 33.3152, lng: 44.3661, tz: "Asia/Baghdad", method: "MuslimWorldLeague" },
    { id: "basra", ar: "البصرة", en: "Basra", cAr: "العراق", cEn: "Iraq", lat: 30.5085, lng: 47.7804, tz: "Asia/Baghdad", method: "MuslimWorldLeague" },
    { id: "mosul", ar: "الموصل", en: "Mosul", cAr: "العراق", cEn: "Iraq", lat: 36.3489, lng: 43.1577, tz: "Asia/Baghdad", method: "MuslimWorldLeague" },
    { id: "erbil", ar: "أربيل", en: "Erbil", cAr: "العراق", cEn: "Iraq", lat: 36.1911, lng: 44.0092, tz: "Asia/Baghdad", method: "MuslimWorldLeague" },
    { id: "sanaa", ar: "صنعاء", en: "Sana'a", cAr: "اليمن", cEn: "Yemen", lat: 15.3694, lng: 44.191, tz: "Asia/Aden", method: "UmmAlQura" },
    { id: "aden", ar: "عدن", en: "Aden", cAr: "اليمن", cEn: "Yemen", lat: 12.7855, lng: 45.0187, tz: "Asia/Aden", method: "UmmAlQura" },
    { id: "khartoum", ar: "الخرطوم", en: "Khartoum", cAr: "السودان", cEn: "Sudan", lat: 15.5007, lng: 32.5599, tz: "Africa/Khartoum", method: "Egyptian" },

    // North Africa
    { id: "casablanca", ar: "الدار البيضاء", en: "Casablanca", cAr: "المغرب", cEn: "Morocco", lat: 33.5731, lng: -7.5898, tz: "Africa/Casablanca", method: "MuslimWorldLeague" },
    { id: "rabat", ar: "الرباط", en: "Rabat", cAr: "المغرب", cEn: "Morocco", lat: 34.0209, lng: -6.8416, tz: "Africa/Casablanca", method: "MuslimWorldLeague" },
    { id: "marrakesh", ar: "مراكش", en: "Marrakesh", cAr: "المغرب", cEn: "Morocco", lat: 31.6295, lng: -7.9811, tz: "Africa/Casablanca", method: "MuslimWorldLeague" },
    { id: "algiers", ar: "الجزائر", en: "Algiers", cAr: "الجزائر", cEn: "Algeria", lat: 36.7538, lng: 3.0588, tz: "Africa/Algiers", method: "MuslimWorldLeague" },
    { id: "oran", ar: "وهران", en: "Oran", cAr: "الجزائر", cEn: "Algeria", lat: 35.6969, lng: -0.6331, tz: "Africa/Algiers", method: "MuslimWorldLeague" },
    { id: "tunis", ar: "تونس", en: "Tunis", cAr: "تونس", cEn: "Tunisia", lat: 36.8065, lng: 10.1815, tz: "Africa/Tunis", method: "MuslimWorldLeague" },
    { id: "tripoli", ar: "طرابلس", en: "Tripoli", cAr: "ليبيا", cEn: "Libya", lat: 32.8872, lng: 13.1913, tz: "Africa/Tripoli", method: "Egyptian" },
    { id: "nouakchott", ar: "نواكشوط", en: "Nouakchott", cAr: "موريتانيا", cEn: "Mauritania", lat: 18.0735, lng: -15.9582, tz: "Africa/Nouakchott", method: "MuslimWorldLeague" },

    // Turkey & Wider Muslim World
    { id: "istanbul", ar: "إسطنبول", en: "Istanbul", cAr: "تركيا", cEn: "Turkey", lat: 41.0082, lng: 28.9784, tz: "Europe/Istanbul", method: "Turkey" },
    { id: "ankara", ar: "أنقرة", en: "Ankara", cAr: "تركيا", cEn: "Turkey", lat: 39.9334, lng: 32.8597, tz: "Europe/Istanbul", method: "Turkey" },
    { id: "jakarta", ar: "جاكرتا", en: "Jakarta", cAr: "إندونيسيا", cEn: "Indonesia", lat: -6.2088, lng: 106.8456, tz: "Asia/Jakarta", method: "Singapore" },
    { id: "surabaya", ar: "سورابايا", en: "Surabaya", cAr: "إندونيسيا", cEn: "Indonesia", lat: -7.2575, lng: 112.7521, tz: "Asia/Jakarta", method: "Singapore" },
    { id: "bandung", ar: "باندونغ", en: "Bandung", cAr: "إندونيسيا", cEn: "Indonesia", lat: -6.9175, lng: 107.6191, tz: "Asia/Jakarta", method: "Singapore" },
    { id: "kualalumpur", ar: "كوالالمبور", en: "Kuala Lumpur", cAr: "ماليزيا", cEn: "Malaysia", lat: 3.139, lng: 101.6869, tz: "Asia/Kuala_Lumpur", method: "Singapore" },
    { id: "singapore", ar: "سنغافورة", en: "Singapore", cAr: "سنغافورة", cEn: "Singapore", lat: 1.3521, lng: 103.8198, tz: "Asia/Singapore", method: "Singapore" },
    { id: "karachi", ar: "كراتشي", en: "Karachi", cAr: "باكستان", cEn: "Pakistan", lat: 24.8607, lng: 67.0011, tz: "Asia/Karachi", method: "Karachi" },
    { id: "lahore", ar: "لاهور", en: "Lahore", cAr: "باكستان", cEn: "Pakistan", lat: 31.5204, lng: 74.3587, tz: "Asia/Karachi", method: "Karachi" },
    { id: "islamabad", ar: "إسلام آباد", en: "Islamabad", cAr: "باكستان", cEn: "Pakistan", lat: 33.6844, lng: 73.0479, tz: "Asia/Karachi", method: "Karachi" },
    { id: "dhaka", ar: "دكا", en: "Dhaka", cAr: "بنغلاديش", cEn: "Bangladesh", lat: 23.8103, lng: 90.4125, tz: "Asia/Dhaka", method: "Karachi" },
    { id: "delhi", ar: "نيودلهي", en: "New Delhi", cAr: "الهند", cEn: "India", lat: 28.6139, lng: 77.209, tz: "Asia/Kolkata", method: "Karachi" },
    { id: "mumbai", ar: "مومباي", en: "Mumbai", cAr: "الهند", cEn: "India", lat: 19.076, lng: 72.8777, tz: "Asia/Kolkata", method: "Karachi" },
    { id: "hyderabad", ar: "حيدر آباد", en: "Hyderabad", cAr: "الهند", cEn: "India", lat: 17.385, lng: 78.4867, tz: "Asia/Kolkata", method: "Karachi" },
    { id: "tashkent", ar: "طشقند", en: "Tashkent", cAr: "أوزبكستان", cEn: "Uzbekistan", lat: 41.2995, lng: 69.2401, tz: "Asia/Tashkent", method: "MuslimWorldLeague" },
    { id: "lagos", ar: "لاغوس", en: "Lagos", cAr: "نيجيريا", cEn: "Nigeria", lat: 6.5244, lng: 3.3792, tz: "Africa/Lagos", method: "Egyptian" },
    { id: "nairobi", ar: "نيروبي", en: "Nairobi", cAr: "كينيا", cEn: "Kenya", lat: -1.2921, lng: 36.8219, tz: "Africa/Nairobi", method: "MuslimWorldLeague" },
    { id: "capetown", ar: "كيب تاون", en: "Cape Town", cAr: "جنوب أفريقيا", cEn: "South Africa", lat: -33.9249, lng: 18.4241, tz: "Africa/Johannesburg", method: "MuslimWorldLeague" },

    // Europe, Americas, Australia
    { id: "london", ar: "لندن", en: "London", cAr: "المملكة المتحدة", cEn: "United Kingdom", lat: 51.5074, lng: -0.1278, tz: "Europe/London", method: "MuslimWorldLeague" },
    { id: "birmingham", ar: "برمنغهام", en: "Birmingham", cAr: "المملكة المتحدة", cEn: "United Kingdom", lat: 52.4862, lng: -1.8904, tz: "Europe/London", method: "MuslimWorldLeague" },
    { id: "manchester", ar: "مانشستر", en: "Manchester", cAr: "المملكة المتحدة", cEn: "United Kingdom", lat: 53.4808, lng: -2.2426, tz: "Europe/London", method: "MuslimWorldLeague" },
    { id: "paris", ar: "باريس", en: "Paris", cAr: "فرنسا", cEn: "France", lat: 48.8566, lng: 2.3522, tz: "Europe/Paris", method: "MuslimWorldLeague" },
    { id: "berlin", ar: "برلين", en: "Berlin", cAr: "ألمانيا", cEn: "Germany", lat: 52.52, lng: 13.405, tz: "Europe/Berlin", method: "MuslimWorldLeague" },
    { id: "amsterdam", ar: "أمستردام", en: "Amsterdam", cAr: "هولندا", cEn: "Netherlands", lat: 52.3676, lng: 4.9041, tz: "Europe/Amsterdam", method: "MuslimWorldLeague" },
    { id: "madrid", ar: "مدريد", en: "Madrid", cAr: "إسبانيا", cEn: "Spain", lat: 40.4168, lng: -3.7038, tz: "Europe/Madrid", method: "MuslimWorldLeague" },
    { id: "rome", ar: "روما", en: "Rome", cAr: "إيطاليا", cEn: "Italy", lat: 41.9028, lng: 12.4964, tz: "Europe/Rome", method: "MuslimWorldLeague" },
    { id: "vienna", ar: "فيينا", en: "Vienna", cAr: "النمسا", cEn: "Austria", lat: 48.2082, lng: 16.3738, tz: "Europe/Vienna", method: "MuslimWorldLeague" },
    { id: "stockholm", ar: "ستوكهولم", en: "Stockholm", cAr: "السويد", cEn: "Sweden", lat: 59.3293, lng: 18.0686, tz: "Europe/Stockholm", method: "MuslimWorldLeague" },
    { id: "newyork", ar: "نيويورك", en: "New York", cAr: "الولايات المتحدة", cEn: "United States", lat: 40.7128, lng: -74.006, tz: "America/New_York", method: "NorthAmerica" },
    { id: "washington", ar: "واشنطن", en: "Washington, D.C.", cAr: "الولايات المتحدة", cEn: "United States", lat: 38.9072, lng: -77.0369, tz: "America/New_York", method: "NorthAmerica" },
    { id: "chicago", ar: "شيكاغو", en: "Chicago", cAr: "الولايات المتحدة", cEn: "United States", lat: 41.8781, lng: -87.6298, tz: "America/Chicago", method: "NorthAmerica" },
    { id: "houston", ar: "هيوستن", en: "Houston", cAr: "الولايات المتحدة", cEn: "United States", lat: 29.7604, lng: -95.3698, tz: "America/Chicago", method: "NorthAmerica" },
    { id: "losangeles", ar: "لوس أنجلوس", en: "Los Angeles", cAr: "الولايات المتحدة", cEn: "United States", lat: 34.0522, lng: -118.2437, tz: "America/Los_Angeles", method: "NorthAmerica" },
    { id: "toronto", ar: "تورونتو", en: "Toronto", cAr: "كندا", cEn: "Canada", lat: 43.6532, lng: -79.3832, tz: "America/Toronto", method: "NorthAmerica" },
    { id: "montreal", ar: "مونتريال", en: "Montreal", cAr: "كندا", cEn: "Canada", lat: 45.5017, lng: -73.5673, tz: "America/Toronto", method: "NorthAmerica" },
    { id: "sydney", ar: "سيدني", en: "Sydney", cAr: "أستراليا", cEn: "Australia", lat: -33.8688, lng: 151.2093, tz: "Australia/Sydney", method: "MuslimWorldLeague" },
    { id: "melbourne", ar: "ملبورن", en: "Melbourne", cAr: "أستراليا", cEn: "Australia", lat: -37.8136, lng: 144.9631, tz: "Australia/Melbourne", method: "MuslimWorldLeague" },
    { id: "tokyo", ar: "طوكيو", en: "Tokyo", cAr: "اليابان", cEn: "Japan", lat: 35.6762, lng: 139.6503, tz: "Asia/Tokyo", method: "MuslimWorldLeague" }
  ];

  var METHODS = [
    { key: "UmmAlQura", ar: "تقويم أم القرى (مكة المكرمة)", en: "Umm Al-Qura (Makkah)" },
    { key: "MuslimWorldLeague", ar: "رابطة العالم الإسلامي", en: "Muslim World League" },
    { key: "Egyptian", ar: "الهيئة المصرية العامة للمساحة", en: "Egyptian General Authority" },
    { key: "Dubai", ar: "دبي (الإمارات)", en: "Dubai (UAE)" },
    { key: "Qatar", ar: "قطر", en: "Qatar" },
    { key: "Kuwait", ar: "الكويت", en: "Kuwait" },
    { key: "Turkey", ar: "رئاسة الشؤون الدينية (تركيا)", en: "Diyanet (Turkey)" },
    { key: "Singapore", ar: "سنغافورة / إندونيسيا / ماليزيا", en: "Singapore / SE Asia" },
    { key: "Karachi", ar: "جامعة العلوم الإسلامية (كراتشي)", en: "Karachi" },
    { key: "NorthAmerica", ar: "أمريكا الشمالية (ISNA)", en: "North America (ISNA)" },
    { key: "MoonsightingCommittee", ar: "لجنة تحري الهلال", en: "Moonsighting Committee" }
  ];

  var HIJRI_MONTHS_AR = [
    "محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة",
    "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
  ];
  var HIJRI_MONTHS_EN = [
    "Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhirah",
    "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul-Qi'dah", "Dhul-Hijjah"
  ];
  var GREG_MONTHS_AR = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
  ];
  var GREG_MONTHS_EN = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  var WEEKDAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var WEEKDAYS_AR_SHORT = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
  var WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var WEEKDAYS_EN_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  var OCCASIONS = {
    "1-1":  { ar: "رأس السنة الهجرية", en: "Islamic New Year", kind: "major" },
    "1-9":  { ar: "تاسوعاء", en: "Tasu'a", kind: "fast" },
    "1-10": { ar: "يوم عاشوراء", en: "Day of Ashura", kind: "major" },
    "9-1":  { ar: "أول أيام رمضان", en: "Start of Ramadan", kind: "major" },
    "9-27": { ar: "ليلة ٢٧ رمضان", en: "27th of Ramadan", kind: "major" },
    "10-1": { ar: "عيد الفطر المبارك", en: "Eid al-Fitr", kind: "eid" },
    "12-1": { ar: "بداية عشر ذي الحجة", en: "First of Dhul-Hijjah", kind: "fast" },
    "12-8": { ar: "يوم التروية", en: "Day of Tarwiyah", kind: "fast" },
    "12-9": { ar: "يوم عرفة", en: "Day of Arafah", kind: "major" },
    "12-10":{ ar: "عيد الأضحى المبارك", en: "Eid al-Adha", kind: "eid" },
    "12-11":{ ar: "أيام التشريق", en: "Days of Tashreeq", kind: "tashreeq" },
    "12-12":{ ar: "أيام التشريق", en: "Days of Tashreeq", kind: "tashreeq" },
    "12-13":{ ar: "أيام التشريق", en: "Days of Tashreeq", kind: "tashreeq" }
  };

  function toArDigits(s) {
    return String(s).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; });
  }
  function fmtNum(n, isAr) {
    return isAr ? toArDigits(n) : String(n);
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  // ---- Umm Al-Qura Hijri Engine (ICU official table + exact binary inverse) ----
  var umalquraFmt = null;
  var hasUmalqura = false;
  try {
    umalquraFmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
      year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC"
    });
    var testParts = umalquraFmt.formatToParts(new Date(Date.UTC(2026, 11, 20, 12)));
    var ty = Number((testParts.find(function (p) { return p.type === "year"; }) || {}).value);
    if (ty === 1448) hasUmalqura = true;
  } catch (e) { hasUmalqura = false; }

  function rawGregToHijriUTC(utcMs) {
    if (hasUmalqura && umalquraFmt) {
      var parts = umalquraFmt.formatToParts(new Date(utcMs));
      var hy = 0, hm = 0, hd = 0;
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === "year") hy = parseInt(parts[i].value, 10);
        else if (parts[i].type === "month") hm = parseInt(parts[i].value, 10);
        else if (parts[i].type === "day") hd = parseInt(parts[i].value, 10);
      }
      if (hy > 0 && hm >= 1 && hm <= 12 && hd >= 1 && hd <= 30) {
        return { hy: hy, hm: hm, hd: hd };
      }
    }
    // Tabular Kuwaiti fallback for ancient browsers without ICU umalqura
    var jd = Math.floor(utcMs / 86400000) + 2440588;
    var l = jd - 1948440 + 10632;
    var n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    var j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719))
          + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
    l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50))
      - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
    var hm2 = Math.floor((24 * l) / 709);
    var hd2 = l - Math.floor((709 * hm2) / 24);
    var hy2 = 30 * n + j - 30;
    return { hy: hy2, hm: hm2, hd: hd2 };
  }

  function gregorianToHijri(y, m, d, adj) {
    var shift = (adj || 0) * 86400000;
    return rawGregToHijriUTC(Date.UTC(y, m - 1, d, 12) + shift);
  }

  function cmpHijri(a, b) {
    if (a.hy !== b.hy) return a.hy - b.hy;
    if (a.hm !== b.hm) return a.hm - b.hm;
    return a.hd - b.hd;
  }

  function hijriToGregorian(hy, hm, hd, adj) {
    var target = { hy: hy, hm: hm, hd: hd };
    // Approximate UTC day using standard lunar year ratio (354.367 days)
    var approxDays = Math.floor((hy - 1) * 354.367 + (hm - 1) * 29.5306 + hd) - 492148;
    var lo = approxDays - 25;
    var hi = approxDays + 25;
    var shift = (adj || 0) * 86400000;
    while (lo <= hi) {
      var mid = Math.floor((lo + hi) / 2);
      var h = rawGregToHijriUTC(mid * 86400000 + 43200000 + shift);
      var c = cmpHijri(h, target);
      if (c === 0) {
        var dt = new Date(mid * 86400000 + 43200000);
        return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
      }
      if (c < 0) lo = mid + 1;
      else hi = mid - 1;
    }
    var fallback = new Date(lo * 86400000 + 43200000);
    return { y: fallback.getUTCFullYear(), m: fallback.getUTCMonth() + 1, d: fallback.getUTCDate() };
  }

  function hijriMonthLength(hy, hm, adj) {
    var start = hijriToGregorian(hy, hm, 1, adj);
    var nextHy = hm === 12 ? hy + 1 : hy;
    var nextHm = hm === 12 ? 1 : hm + 1;
    var end = hijriToGregorian(nextHy, nextHm, 1, adj);
    var days = Math.round((Date.UTC(end.y, end.m - 1, end.d) - Date.UTC(start.y, start.m - 1, start.d)) / 86400000);
    return (days === 29 || days === 30) ? days : 30;
  }

  function gregorianMonthLength(y, m) {
    return new Date(Date.UTC(y, m, 0)).getUTCDate();
  }

  function getWeekday(y, m, d) {
    return new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
  }

  function getIslamicOccasion(hm, hd) {
    return OCCASIONS[hm + "-" + hd] || null;
  }

  function isWhiteDay(hm, hd) {
    if (hm === 12 && hd === 13) return false; // 13 Dhul-Hijjah is Tashreeq (fasting prohibited)
    return hd === 13 || hd === 14 || hd === 15;
  }

  function formatHijriDate(h, isAr) {
    if (isAr) {
      return toArDigits(h.hd) + " " + HIJRI_MONTHS_AR[h.hm - 1] + " " + toArDigits(h.hy) + " هـ";
    }
    return h.hd + " " + HIJRI_MONTHS_EN[h.hm - 1] + " " + h.hy + " AH";
  }

  function formatGregorianDate(y, m, d, isAr) {
    if (isAr) {
      return toArDigits(d) + " " + GREG_MONTHS_AR[m - 1] + " " + toArDigits(y) + " م";
    }
    return GREG_MONTHS_EN[m - 1] + " " + d + ", " + y;
  }

  // ---- City & Preferences Store ----
  function getCityById(id) {
    for (var i = 0; i < CITIES.length; i++) {
      if (CITIES[i].id === id) return CITIES[i];
    }
    return CITIES[0]; // Makkah default
  }

  function loadPrefs() {
    var prefs = {
      city: CITIES[0], // Makkah default
      method: "auto",
      madhab: "shafi",
      hijriAdj: 0,
      use24: false
    };
    try {
      var rawCity = localStorage.getItem("tarteela_city");
      if (rawCity) {
        if (rawCity.charAt(0) === "{") {
          var parsed = JSON.parse(rawCity);
          if (parsed && typeof parsed.lat === "number" && typeof parsed.lng === "number") {
            prefs.city = parsed;
          }
        } else {
          prefs.city = getCityById(rawCity);
        }
      }
      var m = localStorage.getItem("tarteela_calc");
      if (m) prefs.method = m;
      var md = localStorage.getItem("tarteela_madhab");
      if (md === "hanafi" || md === "shafi") prefs.madhab = md;
      var adj = parseInt(localStorage.getItem("tarteela_hijri_adj"), 10);
      if (!isNaN(adj) && adj >= -2 && adj <= 2) prefs.hijriAdj = adj;
      if (localStorage.getItem("tarteela_time_fmt") === "24") prefs.use24 = true;
    } catch (e) {}
    return prefs;
  }

  function savePrefs(prefs) {
    try {
      if (prefs.city) {
        if (prefs.city.id === "geo") {
          localStorage.setItem("tarteela_city", JSON.stringify(prefs.city));
        } else {
          localStorage.setItem("tarteela_city", prefs.city.id);
        }
      }
      if (prefs.method) localStorage.setItem("tarteela_calc", prefs.method);
      if (prefs.madhab) localStorage.setItem("tarteela_madhab", prefs.madhab);
      if (typeof prefs.hijriAdj === "number") localStorage.setItem("tarteela_hijri_adj", String(prefs.hijriAdj));
      if (typeof prefs.use24 === "boolean") localStorage.setItem("tarteela_time_fmt", prefs.use24 ? "24" : "12");
    } catch (e) {}
  }

  function guessMethodForCoords(lat, lng) {
    if (lat >= 16 && lat <= 33 && lng >= 34 && lng <= 56) return "UmmAlQura";
    if (lat >= 22 && lat <= 32 && lng >= 24 && lng <= 36) return "Egyptian";
    if (lat >= 36 && lat <= 42 && lng >= 26 && lng <= 45) return "Turkey";
    if (lat >= -11 && lat <= 8 && lng >= 95 && lng <= 141) return "Singapore";
    if (lat >= 23 && lat <= 37 && lng >= 60 && lng <= 92) return "Karachi";
    if (lng >= -170 && lng <= -50 && lat >= 15) return "NorthAmerica";
    return "MuslimWorldLeague";
  }

  function getCityToday(tz) {
    try {
      var fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit"
      });
      var parts = fmt.format(new Date()).split("-");
      return { y: parseInt(parts[0], 10), m: parseInt(parts[1], 10), d: parseInt(parts[2], 10) };
    } catch (e) {
      var now = new Date();
      return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
    }
  }

  // ---- Prayer Times Computation via vendored adhan.js ----
  function resolveMethodKey(city, methodSetting) {
    return (methodSetting && methodSetting !== "auto") ? methodSetting : (city.method || "UmmAlQura");
  }

  function buildAdhanParams(methodKey, madhabKey, lat) {
    var A = global.adhan;
    var factory = A.CalculationMethod[methodKey] || A.CalculationMethod.UmmAlQura;
    var params = factory();
    params.madhab = (madhabKey === "hanafi") ? A.Madhab.Hanafi : A.Madhab.Shafi;
    if (Math.abs(lat) >= 48) {
      params.highLatitudeRule = A.HighLatitudeRule.recommended(new A.Coordinates(lat, 0));
    }
    return params;
  }

  function computePrayerTimes(city, y, m, d, methodSetting, madhabKey) {
    var A = global.adhan;
    var coords = new A.Coordinates(city.lat, city.lng);
    var methodKey = resolveMethodKey(city, methodSetting);
    var params = buildAdhanParams(methodKey, madhabKey, city.lat);
    var date = new Date(y, m - 1, d, 12, 0, 0);
    var pt = new A.PrayerTimes(coords, date, params);
    var st = new A.SunnahTimes(pt);
    var qibla = A.Qibla(coords);
    return {
      fajr: pt.fajr,
      sunrise: pt.sunrise,
      dhuhr: pt.dhuhr,
      asr: pt.asr,
      maghrib: pt.maghrib,
      isha: pt.isha,
      middleOfTheNight: st.middleOfTheNight,
      lastThirdOfTheNight: st.lastThirdOfTheNight,
      qibla: qibla,
      methodKey: methodKey,
      raw: pt
    };
  }

  function formatTime(date, tz, isAr, use24) {
    if (!date || isNaN(date.getTime())) return "—";
    try {
      var opts = {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: !use24
      };
      var locale = isAr ? "ar-SA-u-nu-arab" : "en-US";
      var str = new Intl.DateTimeFormat(locale, opts).format(date);
      return str;
    } catch (e) {
      var h = date.getHours(), mn = pad2(date.getMinutes());
      if (use24) return fmtNum(pad2(h) + ":" + mn, isAr);
      var suffix = h >= 12 ? (isAr ? "م" : "PM") : (isAr ? "ص" : "AM");
      var h12 = h % 12 || 12;
      return fmtNum(h12 + ":" + mn, isAr) + " " + suffix;
    }
  }

  function formatCountdown(ms, isAr) {
    if (ms < 0) ms = 0;
    var totalSec = Math.floor(ms / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    var txt = pad2(h) + ":" + pad2(m) + ":" + pad2(s);
    return isAr ? toArDigits(txt) : txt;
  }

  function normalizeAr(s) {
    return (s || "").toLowerCase()
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/[ً-ٰٟ]/g, "")
      .trim();
  }

  function searchCities(query) {
    var q = normalizeAr(query);
    if (!q) return CITIES.slice(0, 12);
    return CITIES.filter(function (c) {
      return normalizeAr(c.ar).indexOf(q) !== -1
        || normalizeAr(c.cAr).indexOf(q) !== -1
        || c.en.toLowerCase().indexOf(q) !== -1
        || c.cEn.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 14);
  }

  function getMethodLabel(key, isAr) {
    for (var i = 0; i < METHODS.length; i++) {
      if (METHODS[i].key === key) return isAr ? METHODS[i].ar : METHODS[i].en;
    }
    return key;
  }

  // ---- Haversine Nearest City (for accurate GPS calculation method & label) ----
  function haversineKm(lat1, lng1, lat2, lng2) {
    var R = 6371, rad = Math.PI / 180;
    var dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
      + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function findNearestCity(lat, lng) {
    var best = CITIES[0], bestDist = Infinity;
    for (var i = 0; i < CITIES.length; i++) {
      var d = haversineKm(lat, lng, CITIES[i].lat, CITIES[i].lng);
      if (d < bestDist) { bestDist = d; best = CITIES[i]; }
    }
    return { city: best, distKm: bestDist };
  }

  function buildGeoCity(lat, lng) {
    var tz = "Asia/Riyadh";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    var near = findNearestCity(lat, lng);
    var method = near.distKm < 650 ? near.city.method : guessMethodForCoords(lat, lng);
    var arName = near.distKm < 25 ? ("موقعي (" + near.city.ar + ")")
               : near.distKm < 180 ? ("موقعي (قرب " + near.city.ar + ")")
               : "موقعي الحالي (GPS)";
    var enName = near.distKm < 25 ? ("My Location (" + near.city.en + ")")
               : near.distKm < 180 ? ("My Location (near " + near.city.en + ")")
               : "My Location (GPS)";
    return {
      id: "geo",
      ar: arName,
      en: enName,
      cAr: toArDigits(lat.toFixed(2)) + "°، " + toArDigits(lng.toFixed(2)) + "°",
      cEn: lat.toFixed(2) + "°, " + lng.toFixed(2) + "°",
      lat: lat,
      lng: lng,
      tz: tz,
      method: method
    };
  }

  // ---- Lunar Astronomy Engine: Jean Meeus Ch. 49 (New/Full Moon) + SunCalc ----
  var RAD = Math.PI / 180;
  function sinD(deg) { return Math.sin(deg * RAD); }

  // Exact astronomical phase time (k integer = New Moon, k + 0.5 = Full Moon)
  // Jean Meeus, "Astronomical Algorithms" (2nd ed.), Chapter 49 — accuracy ~1-2 min
  function meeusPhaseDate(k) {
    var isFull = Math.abs((k - Math.floor(k)) - 0.5) < 0.01;
    var T = k / 1236.85;
    var T2 = T * T, T3 = T2 * T, T4 = T3 * T;
    var JDE = 2451550.09766 + 29.530588861 * k + 0.00015437 * T2 - 0.000000150 * T3 + 0.00000000073 * T4;
    var E = 1 - 0.002516 * T - 0.0000074 * T2;
    var M = 2.5534 + 29.10535670 * k - 0.0000014 * T2 - 0.00000011 * T3;
    var Mp = 201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4;
    var F = 160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4;
    var Om = 124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3;

    var corr = 0;
    if (!isFull) {
      corr = -0.40720 * sinD(Mp)
        + 0.17241 * E * sinD(M)
        + 0.01608 * sinD(2 * Mp)
        + 0.01039 * sinD(2 * F)
        + 0.00739 * E * sinD(Mp - M)
        - 0.00514 * E * sinD(Mp + M)
        + 0.00208 * E * E * sinD(2 * M)
        - 0.00111 * sinD(Mp - 2 * F)
        - 0.00057 * sinD(Mp + 2 * F)
        + 0.00056 * E * sinD(2 * Mp + M)
        - 0.00042 * sinD(3 * Mp)
        + 0.00042 * E * sinD(M + 2 * F)
        + 0.00038 * E * sinD(M - 2 * F)
        - 0.00024 * E * sinD(2 * Mp - M)
        - 0.00017 * sinD(Om)
        - 0.00007 * sinD(Mp + 2 * M)
        + 0.00004 * sinD(2 * Mp - 2 * F)
        + 0.00004 * sinD(3 * M)
        + 0.00003 * sinD(Mp + M - 2 * F)
        + 0.00003 * sinD(2 * Mp + 2 * F)
        - 0.00003 * sinD(Mp + M + 2 * F)
        + 0.00003 * sinD(Mp - M + 2 * F)
        - 0.00002 * sinD(Mp - M - 2 * F)
        - 0.00002 * sinD(3 * Mp + M)
        + 0.00002 * sinD(4 * Mp);
    } else {
      corr = -0.40614 * sinD(Mp)
        + 0.17302 * E * sinD(M)
        + 0.01614 * sinD(2 * Mp)
        + 0.01043 * sinD(2 * F)
        + 0.00734 * E * sinD(Mp - M)
        - 0.00515 * E * sinD(Mp + M)
        + 0.00209 * E * E * sinD(2 * M)
        - 0.00111 * sinD(Mp - 2 * F)
        - 0.00057 * sinD(Mp + 2 * F)
        + 0.00056 * E * sinD(2 * Mp + M)
        - 0.00042 * sinD(3 * Mp)
        + 0.00042 * E * sinD(M + 2 * F)
        + 0.00038 * E * sinD(M - 2 * F)
        - 0.00024 * E * sinD(2 * Mp - M)
        - 0.00017 * sinD(Om)
        - 0.00007 * sinD(Mp + 2 * M)
        + 0.00004 * sinD(2 * Mp - 2 * F)
        + 0.00004 * sinD(3 * M)
        + 0.00003 * sinD(Mp + M - 2 * F)
        + 0.00003 * sinD(2 * Mp + 2 * F)
        - 0.00003 * sinD(Mp + M + 2 * F)
        + 0.00003 * sinD(Mp - M + 2 * F)
        - 0.00002 * sinD(Mp - M - 2 * F)
        - 0.00002 * sinD(3 * Mp + M)
        + 0.00002 * sinD(4 * Mp);
    }

    // Planetary arguments A1..A14
    var A1 = 299.77 + 0.107408 * k - 0.009173 * T2;
    var A2 = 251.88 + 0.016321 * k;
    var A3 = 251.83 + 26.651886 * k;
    var A4 = 349.42 + 36.412478 * k;
    var A5 = 84.66 + 18.206239 * k;
    var A6 = 141.74 + 53.303771 * k;
    var A7 = 207.14 + 2.453732 * k;
    var A8 = 154.84 + 7.306860 * k;
    var A9 = 34.52 + 27.261239 * k;
    var A10 = 207.19 + 0.121824 * k;
    var A11 = 291.34 + 1.844379 * k;
    var A12 = 161.72 + 24.198154 * k;
    var A13 = 239.56 + 25.513099 * k;
    var A14 = 331.55 + 3.592518 * k;

    var plan = 0.000325 * sinD(A1) + 0.000165 * sinD(A2) + 0.000164 * sinD(A3)
      + 0.000126 * sinD(A4) + 0.000110 * sinD(A5) + 0.000062 * sinD(A6)
      + 0.000060 * sinD(A7) + 0.000056 * sinD(A8) + 0.000047 * sinD(A9)
      + 0.000042 * sinD(A10) + 0.000040 * sinD(A11) + 0.000037 * sinD(A12)
      + 0.000035 * sinD(A13) + 0.000023 * sinD(A14);

    // Convert Dynamical Time (TT) -> UTC (Delta-T ~ 69s in 2020s)
    var jdUtc = (JDE + corr + plan) - (69 / 86400);
    return new Date((jdUtc - 2440587.5) * 86400000);
  }

  function approxKForDate(date) {
    var year = date.getUTCFullYear() + (date.getUTCMonth() + (date.getUTCDate() - 1) / 30) / 12;
    return Math.round((year - 2000) * 12.3685);
  }

  function getLocalYMD(date, tz) {
    try {
      var parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit"
      }).format(date).split("-");
      return { y: parseInt(parts[0], 10), m: parseInt(parts[1], 10), d: parseInt(parts[2], 10) };
    } catch (e) {
      return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
    }
  }

  function getMoonTimesInCity(city, y, m, d) {
    var SC = global.SunCalc;
    var rise = null, set = null, illum = null;
    if (SC) {
      // Scan d-1, d, d+1 in UTC and pick the event matching local (y, m, d) in city.tz
      var rises = [], sets = [];
      for (var delta = -1; delta <= 1; delta++) {
        var mt = SC.getMoonTimes(new Date(Date.UTC(y, m - 1, d + delta, 0, 0, 0)), city.lat, city.lng, true);
        if (mt.rise) {
          var ry = getLocalYMD(mt.rise, city.tz);
          if (ry.y === y && ry.m === m && ry.d === d) rises.push(mt.rise);
        }
        if (mt.set) {
          var sy = getLocalYMD(mt.set, city.tz);
          if (sy.y === y && sy.m === m && sy.d === d) sets.push(mt.set);
        }
      }
      rises.sort(function (a, b) { return a.getTime() - b.getTime(); });
      sets.sort(function (a, b) { return a.getTime() - b.getTime(); });
      if (rises.length) rise = rises[0];
      if (sets.length) set = sets[sets.length - 1]; // latest moonset of that day (evening set)

      // Illumination at local sunset (or noon UTC if unavailable)
      var pt = computePrayerTimes(city, y, m, d, "auto", "shafi");
      var refTime = (pt && pt.maghrib) ? pt.maghrib : new Date(Date.UTC(y, m - 1, d, 15, 0, 0));
      illum = SC.getMoonIllumination(refTime);
    }
    var phase = illum ? illum.phase : 0;
    var frac = illum ? illum.fraction : 0;
    return {
      rise: rise,
      set: set,
      fraction: frac,
      phase: phase,
      phaseLabelAr: moonPhaseLabel(phase, true),
      phaseLabelEn: moonPhaseLabel(phase, false)
    };
  }

  function moonPhaseLabel(phase, isAr) {
    if (phase < 0.03 || phase > 0.97) return isAr ? "محاق (ولادة القمر)" : "New Moon";
    if (phase < 0.22) return isAr ? "هلال متزايد" : "Waxing Crescent";
    if (phase < 0.28) return isAr ? "التربيع الأول" : "First Quarter";
    if (phase < 0.47) return isAr ? "أحدب متزايد" : "Waxing Gibbous";
    if (phase < 0.53) return isAr ? "بدر مكتمل" : "Full Moon";
    if (phase < 0.72) return isAr ? "أحدب متناقص" : "Waning Gibbous";
    if (phase < 0.78) return isAr ? "التربيع الأخير" : "Last Quarter";
    return isAr ? "هلال متناقص" : "Waning Crescent";
  }

  function moonPhaseSvg(phase, size) {
    var s = size || 36;
    // Illuminated part in luminous gold (#F9CD81), hidden/unlit part in deep black (#040812)
    var lit = "#F9CD81", dark = "#040812";
    var waxing = phase <= 0.5;
    var k = Math.cos(phase * 2 * Math.PI); // 1 at new, 0 at quarter, -1 at full
    var rx = Math.abs(k) * 14;
    var sweepOuter = waxing ? 1 : 0;
    var sweepInner = waxing ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
    var path = "M 18 4 A 14 14 0 0 " + sweepOuter + " 18 32 A " + rx.toFixed(2) + " 14 0 0 " + sweepInner + " 18 4 Z";
    if (phase < 0.02 || phase > 0.98) path = "";
    else if (Math.abs(phase - 0.5) < 0.02) path = "M 18 4 A 14 14 0 1 1 17.99 4 Z";
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 36 36" aria-hidden="true">'
      + '<circle cx="18" cy="18" r="14" fill="' + dark + '" stroke="rgba(249,205,129,0.55)" stroke-width="1.3"/>'
      + (path ? '<path d="' + path + '" fill="' + lit + '"/>' : '')
      + '</svg>';
  }

  function findNewMoonNearDate(targetUtcMs) {
    var k0 = approxKForDate(new Date(targetUtcMs));
    var bestK = k0, bestDate = meeusPhaseDate(k0), bestDiff = Math.abs(bestDate.getTime() - targetUtcMs);
    for (var dk = -2; dk <= 2; dk++) {
      var d = meeusPhaseDate(k0 + dk);
      var diff = Math.abs(d.getTime() - targetUtcMs);
      if (diff < bestDiff) { bestDiff = diff; bestK = k0 + dk; bestDate = d; }
    }
    return { k: bestK, date: bestDate };
  }

  // Build complete conjunction-day report for the New Moon that ushers in Hijri month (hy, hm)
  function getConjunctionForHijriMonth(city, hy, hm, adj, methodSetting, madhabKey) {
    var startG = hijriToGregorian(hy, hm, 1, adj);
    var startMs = Date.UTC(startG.y, startG.m - 1, startG.d, 0, 0, 0);
    var nm = findNewMoonNearDate(startMs - 86400000); // ~1 day before 1st of month
    var birthDate = nm.date;
    var fullMoonDate = meeusPhaseDate(nm.k + 0.5);

    var bLoc = getLocalYMD(birthDate, city.tz);
    var bHijri = gregorianToHijri(bLoc.y, bLoc.m, bLoc.d, adj);
    var pt = computePrayerTimes(city, bLoc.y, bLoc.m, bLoc.d, methodSetting || "auto", madhabKey || "shafi");
    var mt = getMoonTimesInCity(city, bLoc.y, bLoc.m, bLoc.d);

    var sunset = pt.maghrib;
    var sunrise = pt.sunrise;
    var moonset = mt.set;
    var moonrise = mt.rise;

    // If moonset happens just past midnight (very rare on conjunction day, but handle cleanly)
    var lagMin = (moonset && sunset) ? Math.round((moonset.getTime() - sunset.getTime()) / 60000) : null;
    var ageAtSunsetMin = sunset ? Math.round((sunset.getTime() - birthDate.getTime()) / 60000) : null;

    return {
      targetHy: hy,
      targetHm: hm,
      monthStartGreg: startG,
      birthDate: birthDate,
      birthLocal: bLoc,
      birthHijri: bHijri,
      fullMoonDate: fullMoonDate,
      sunrise: sunrise,
      sunset: sunset,
      moonrise: moonrise,
      moonset: moonset,
      lagMin: lagMin,
      ageAtSunsetMin: ageAtSunsetMin
    };
  }

  function getNewMoonsForHijriYear(city, hy, adj, methodSetting, madhabKey) {
    var list = [];
    for (var hm = 1; hm <= 12; hm++) {
      list.push(getConjunctionForHijriMonth(city, hy, hm, adj, methodSetting, madhabKey));
    }
    return list;
  }

  function getNextNewMoonReport(city, adj, methodSetting, madhabKey) {
    var nowMs = Date.now();
    var td = getCityToday(city.tz);
    var tdH = gregorianToHijri(td.y, td.m, td.d, adj);
    var candidates = [
      [tdH.hy, tdH.hm],
      [tdH.hm === 12 ? tdH.hy + 1 : tdH.hy, tdH.hm === 12 ? 1 : tdH.hm + 1],
      [tdH.hm >= 11 ? tdH.hy + 1 : tdH.hy, ((tdH.hm + 1) % 12) + 1]
    ];
    for (var i = 0; i < candidates.length; i++) {
      var rep = getConjunctionForHijriMonth(city, candidates[i][0], candidates[i][1], adj, methodSetting, madhabKey);
      if (rep.birthDate.getTime() >= nowMs - 12 * 3600000) return rep;
    }
    return getConjunctionForHijriMonth(city, tdH.hy, tdH.hm === 12 ? 1 : tdH.hm + 1, adj, methodSetting, madhabKey);
  }

  function getConjunctionOnLocalDate(city, y, m, d, adj, methodSetting, madhabKey) {
    var middayMs = Date.UTC(y, m - 1, d, 12, 0, 0);
    var nm = findNewMoonNearDate(middayMs);
    var bLoc = getLocalYMD(nm.date, city.tz);
    if (bLoc.y !== y || bLoc.m !== m || bLoc.d !== d) return null;
    // Determine which upcoming Hijri month this New Moon ushers in (check date + 3 days)
    var plus3 = new Date(Date.UTC(y, m - 1, d + 3, 12));
    var nextH = gregorianToHijri(plus3.getUTCFullYear(), plus3.getUTCMonth() + 1, plus3.getUTCDate(), adj);
    return getConjunctionForHijriMonth(city, nextH.hy, nextH.hm, adj, methodSetting, madhabKey);
  }

  function formatLagLabel(rep, isAr) {
    if (rep.ageAtSunsetMin !== null && rep.ageAtSunsetMin <= 0) {
      return isAr ? "يولد بعد الغروب" : "Born after sunset";
    }
    if (rep.lagMin === null) return "—";
    if (rep.lagMin > 0) {
      return isAr
        ? "يمكث " + toArDigits(rep.lagMin) + " د بعد الغروب"
        : "Stays " + rep.lagMin + "m after sunset";
    }
    if (rep.lagMin < 0) {
      return isAr
        ? "يغرب قبل الشمس بـ " + toArDigits(Math.abs(rep.lagMin)) + " د"
        : "Sets " + Math.abs(rep.lagMin) + "m before sunset";
    }
    return isAr ? "يغرب مع الشمس" : "Sets with sunset";
  }

  function formatAgeAtSunset(ageMin, isAr) {
    if (ageMin === null) return "—";
    if (ageMin <= 0) {
      var afterH = Math.floor(Math.abs(ageMin) / 60), afterM = Math.abs(ageMin) % 60;
      return isAr
        ? "بعد الغروب بـ " + toArDigits(afterH) + " س " + toArDigits(afterM) + " د"
        : afterH + "h " + afterM + "m after sunset";
    }
    var h = Math.floor(ageMin / 60), mn = ageMin % 60;
    return isAr
      ? toArDigits(h) + " س " + toArDigits(mn) + " د"
      : h + "h " + mn + "m";
  }

  function formatCrescentHorizonNote(rep, isAr) {
    if (rep.ageAtSunsetMin !== null && rep.ageAtSunsetMin <= 0) {
      var ah = Math.floor(Math.abs(rep.ageAtSunsetMin) / 60);
      var am = Math.abs(rep.ageAtSunsetMin) % 60;
      var durAr = (ah > 0 ? toArDigits(ah) + " س " : "") + toArDigits(am) + " د";
      var durEn = (ah > 0 ? ah + "h " : "") + am + "m";
      if (rep.lagMin !== null && rep.lagMin < 0) {
        return isAr
          ? "يولد بعد غروب الشمس بـ " + durAr + " · ويغرب قبلها بـ " + toArDigits(Math.abs(rep.lagMin)) + " د"
          : "Born " + durEn + " after sunset · Sets " + Math.abs(rep.lagMin) + "m before sunset";
      }
      return isAr
        ? "يولد بعد غروب الشمس بـ " + durAr + " (تُتحرّى الرؤية مساء الغد)"
        : "Born " + durEn + " after sunset (sighting next evening)";
    }
    if (rep.lagMin !== null && rep.lagMin > 0) {
      return isAr
        ? "يولد قبل الغروب · ويمكث بالأفق " + toArDigits(rep.lagMin) + " دقيقة بعد غروب الشمس"
        : "Born before sunset · Stays " + rep.lagMin + "m above horizon after sunset";
    }
    if (rep.lagMin !== null && rep.lagMin < 0) {
      return isAr
        ? "يولد قبل الغروب · ويغرب قبل الشمس بـ " + toArDigits(Math.abs(rep.lagMin)) + " دقيقة"
        : "Born before sunset · Sets " + Math.abs(rep.lagMin) + "m before sunset";
    }
    return isAr ? "يولد قبل الغروب ويغرب مع الشمس" : "Born before sunset · Sets with sunset";
  }

  // Bilingual shared language controller (same localStorage key as index.html)
  function initLang(onChange) {
    function apply(lang) {
      var isEn = lang === "en";
      document.body.classList.toggle("en", isEn);
      document.documentElement.setAttribute("lang", isEn ? "en" : "ar");
      document.documentElement.setAttribute("dir", isEn ? "ltr" : "rtl");
      if (onChange) onChange(!isEn);
    }
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "ar") {
        localStorage.setItem("tarteela_lang", q);
        apply(q);
      } else if (localStorage.getItem("tarteela_lang") === "en") {
        apply("en");
      } else {
        apply("ar");
      }
    } catch (e) { apply("ar"); }

    return function toggle() {
      var next = document.body.classList.contains("en") ? "ar" : "en";
      try { localStorage.setItem("tarteela_lang", next); } catch (e) {}
      apply(next);
    };
  }

  global.TarteelaIslamic = {
    CITIES: CITIES,
    METHODS: METHODS,
    HIJRI_MONTHS_AR: HIJRI_MONTHS_AR,
    HIJRI_MONTHS_EN: HIJRI_MONTHS_EN,
    GREG_MONTHS_AR: GREG_MONTHS_AR,
    GREG_MONTHS_EN: GREG_MONTHS_EN,
    WEEKDAYS_AR: WEEKDAYS_AR,
    WEEKDAYS_AR_SHORT: WEEKDAYS_AR_SHORT,
    WEEKDAYS_EN: WEEKDAYS_EN,
    WEEKDAYS_EN_SHORT: WEEKDAYS_EN_SHORT,
    toArDigits: toArDigits,
    fmtNum: fmtNum,
    gregorianToHijri: gregorianToHijri,
    hijriToGregorian: hijriToGregorian,
    hijriMonthLength: hijriMonthLength,
    gregorianMonthLength: gregorianMonthLength,
    getWeekday: getWeekday,
    getIslamicOccasion: getIslamicOccasion,
    isWhiteDay: isWhiteDay,
    formatHijriDate: formatHijriDate,
    formatGregorianDate: formatGregorianDate,
    getCityById: getCityById,
    loadPrefs: loadPrefs,
    savePrefs: savePrefs,
    guessMethodForCoords: guessMethodForCoords,
    findNearestCity: findNearestCity,
    buildGeoCity: buildGeoCity,
    getCityToday: getCityToday,
    resolveMethodKey: resolveMethodKey,
    computePrayerTimes: computePrayerTimes,
    formatTime: formatTime,
    formatCountdown: formatCountdown,
    searchCities: searchCities,
    getMethodLabel: getMethodLabel,
    getMoonTimesInCity: getMoonTimesInCity,
    moonPhaseSvg: moonPhaseSvg,
    getConjunctionForHijriMonth: getConjunctionForHijriMonth,
    getNewMoonsForHijriYear: getNewMoonsForHijriYear,
    getNextNewMoonReport: getNextNewMoonReport,
    getConjunctionOnLocalDate: getConjunctionOnLocalDate,
    formatLagLabel: formatLagLabel,
    formatAgeAtSunset: formatAgeAtSunset,
    formatCrescentHorizonNote: formatCrescentHorizonNote,
    initLang: initLang
  };
})(window);
