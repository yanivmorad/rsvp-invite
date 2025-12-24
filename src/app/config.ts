// src/app/invite/config.ts

export const INVITATION_CONFIG = {
  eventTitle: "בְּסִּימָן טוֹב בֵּן בָּא לָנוּ\nבְּיָמָיו יָבוֹא הַגּוֹאֵל", // טקסט פתיחה בראש ההזמנה
  eventSubject: "הברית של נתן מרדכי ושיראל מורדיפר", // נושא האירוע ליומן Google (קריטי)
  familyNames: "נתן מרדכי ושיראל מורדיפר", // שמות ההורים להזמנה
  eventDateHebrew: "ח' טבת תשפ\"ו", // תאריך עברי מעודכן
  eventDateGregorian: "28-12-2025", // תאריך לועזי מעודכן DD-MM-YYYY (קריטי ליומן)
  eventDay: "יום ראשון", // יום בשבוע מעודכן
  venueName: "אולמי הגלריה", // שם האולם
  venueAddress: "החרושת 6, מגדל העמק, ישראל", // כתובת מלאה
  venueDetails: "קבלת פנים - 15:00", // פרטים נוספים + שעת התחלה
  
  venueCoords: { // נקודות ציון ברירת מחדל (קריטי ל-Waze)
    lat: 32.66813981728459, 
    lng: 35.24358878841101,
  },

  colors: {
    primary: '#2f4050',
    secondary: '#e8c8af',
    accent: '#ffffff',
    backgroundGradient: { from: '#faf8f5', to: '#f0e6d8' },
    buttonGradient: { from: '#2f4050', to: '#1e2a36' },
    buttonHoverGradient: { from: '#3b4d63', to: '#141c24' }
  },

  images: {
    background: '/baby_photo.avif' // תמונת רקע להזמנה
  },

  messages: { // טקסטים קבועים להזמנה ול־RSVP
    mainHeader: "בשבח והודיה להשם יתברך נכניס אי\"ה את בנינו בבריתו של אברהם אבינו", // טקסט מרכזי בראש הדף
    closing: "נשמח מאוד לראותכם", // טקסט סיום מתחת לפרטים
  }
};