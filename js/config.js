/*
 * כל הפרטים של המספרה במקום אחד.
 * לשנות כאן טלפון, כתובת, שעות, שירותים ומחירים — האפליקציה מתעדכנת לבד.
 */
window.SHOP = {
  name: 'אורי זוהר',
  nameEn: 'ORI ZOHAR',
  tagline: 'Barber Studio',
  about:
    'סטודיו לתספורות גברים. כל תספורת מתחילה בשיחה קצרה, ממשיכה בעבודה מדויקת ונגמרת רק כשאתה מרוצה מהמראה. בלי לחץ, בלי פס ייצור.',

  // TODO: להחליף בפרטים האמיתיים
  phone: '050-000-0000',
  whatsapp: '972500000000',
  instagram: 'ori.zohar.barber',
  address: 'רחוב הר גילה 22',
  wazeQuery: 'הר גילה 22',
  // העיר של המספרה. בלי עיר גוגל לא יודע איזה "הר גילה" זה, והמפה לא נטענת
  city: '',
  // מה שהמפה מחפשת (העיר מתווספת לבד)
  mapQuery: 'הר גילה 22',
  // הכי מדויק: קואורדינטות מגוגל מפות (לחיצה ארוכה על המקום → המספרים למעלה). למשל mapLat: 31.7, mapLng: 35.2
  mapLat: null,
  mapLng: null,
  // הוראות הגעה בטקסט (חניה, כניסה, קומה). ריק = לא מוצג
  directions: '',

  // שעות פעילות לפי יום (0 = ראשון ... 6 = שבת). null = סגור
  hours: {
    0: ['09:00', '20:00'],
    1: ['09:00', '20:00'],
    2: ['09:00', '20:00'],
    3: ['09:00', '21:00'],
    4: ['09:00', '21:00'],
    5: ['08:00', '14:00'],
    6: null,
  },

  slotMinutes: 30, // רזולוציית השעות ביומן
  // כמה ימים קדימה אפשר לקבוע (בנוסף להיום). 3 = היום ועוד 3 ימים
  bookingDaysAhead: 3,

  services: [
    { id: 'cut', name: 'תספורת', desc: 'כחצי שעה', minutes: 30, price: 70 },
    { id: 'cut-scissors', name: 'תספורת גזירות', desc: 'עבודת מספריים מקצועית ועיצוב', minutes: 30, price: 80, from: true }, // from: המחיר מתחיל מ- (מוצג כ-₪80+)
  ],

  // תמונות לגלריה: לשים קבצים בתיקייה assets/gallery ולכתוב כאן את הנתיב.
  // כל עוד src ריק תוצג גרפיקה זמנית.
  // סטוריז: "קולקציית התספורות שלנו".
  // לשים סרטונים (mp4, צילום לאורך) בתיקייה assets/videos ולהוסיף כאן שורה לכל סרטון.
  // poster = תמונה קטנה לעיגול. cover = פריים ראשון בגודל מלא, מוצג עד שהסרטון מתחיל (לא חובה). title = כיתוב קצר (לא חובה).
  // דוגמה: { src: 'assets/videos/fade-1.mp4', poster: '', title: 'סקין פייד' },
  stories: [
    { src: 'assets/videos/cut-1.mp4', poster: 'assets/videos/cut-1.jpg', cover: 'assets/videos/cut-1-cover.jpg', title: '' },
    { src: 'assets/videos/cut-2.mp4', poster: 'assets/videos/cut-2.jpg', cover: 'assets/videos/cut-2-cover.jpg', title: '' },
    { src: 'assets/videos/cut-3.mp4', poster: 'assets/videos/cut-3.jpg', cover: 'assets/videos/cut-3-cover.jpg', title: '' },
    { src: 'assets/videos/cut-4.mp4', poster: 'assets/videos/cut-4.jpg', cover: 'assets/videos/cut-4-cover.jpg', title: '' },
    { src: 'assets/videos/cut-5.mp4', poster: 'assets/videos/cut-5.jpg', cover: 'assets/videos/cut-5-cover.jpg', title: '' },
  ],

  // כמה תמונות מוצגות לפני כפתור הפלוס
  galleryVisible: 5,
  gallery: [
    { title: 'סקין פייד', src: '' },
    { title: 'קרופ טקסטורה', src: '' },
    { title: 'קלאסי צד', src: '' },
    { title: 'עבודת מספריים', src: '' },
    { title: 'באז קאט', src: '' },
  ],

  // מצב הדגמה: מסמן חלק מהשעות כתפוסות כדי שהיומן ייראה אמיתי.
  // לכבות כשמחברים מערכת תורים אמיתית.
  demoBusySlots: true,
};
