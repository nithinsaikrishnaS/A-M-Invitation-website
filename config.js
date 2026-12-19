/**
 * ============================================================
 *   MUSLIM WEDDING INVITATION — EASY EDIT CONFIGURATION
 *   Edit ONLY the values inside quotes below to customize
 *   your entire website. No HTML/CSS editing needed!
 * ============================================================
 */
const WEDDING_CONFIG = {
  // Browser tab title
  pageTitle: "A.R. Afreen Taj & Mohammed Ali — Wedding Invitation",

  // Full-screen ornate palace-door + wax-seal opening reveal
  openingReveal: {
    enabled: true,
    greeting: "Assalamu Alaikum",
    subtitle: "With the blessings of Allah, you are warmly invited to the wedding of",
    coupleFirst: "A.R. Afreen Taj",
    coupleSecond: "Mohammed Ali",
    buttonHint: "Tap the seal to open"
  },

  // Opening blessing shown above the couple names
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahEnglish: "In the Name of Allah, the Most Gracious, the Most Merciful",
  openingPhrase: "Insha Allah",
  eventBanner: "Wedding Invitation",

  // Host line (who is inviting)
  invitedByLabel: "Invited By",
  invitedByNames: "A. Rahamathulla & A.R. Mubeen Taj",

  // Couple names (displayed in this order on the hero card: First ✦ Second)
  groomName: "A.R. Afreen Taj",
  brideName: "Mohammed Ali",
  // Shown right under the names on the hero card
  heroSubtitle: "Request the honor of your presence at their Wedding Ceremony",
  heroDateLine: "20 & 21 March 2027",
  heroVenueLine: "JVS Palace<br>Lepakshi Road, Srikantapuram<br>Hindupur - 515201",

  // Countdown target date & time (Sunday, 21 March 2027 — update time as needed)
  countdownTarget: "March 21, 2027 11:00:00",
  countdownLabel: "Counting Down to the Wedding",

  // Quranic verse / blessing section
  verseArabic:
    "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
  verseTranslation:
    "“And among His signs is that He created for you spouses from among yourselves so that you may find tranquility in them; and He placed between you affection and mercy.”",
  verseReference: "Surah Ar-Rum (30:21)",

  // Families section (displayed side-by-side: Bride & Groom)
  familiesIntro:
    "With the blessings of Allah (SWT), A. Rahamathulla and A.R. Mubeen Taj cordially invite you and your family to share in the joy of this blessed union.",
  groomFamily: {
    heading: "The Bride",
    name: "A.R. Afreen Taj",
    relation: "Daughter of",
    parents: "A. Rahamathulla & A.R. Mubeen Taj",
    city: ""
  },
  brideFamily: {
    heading: "The Groom",
    name: "Mohammed Ali",
    relation: "Son of",
    parents: "Mohammed Nazeem & Nasreen",
    city: ""
  },

  // Wedding events (20 & 21 March 2027 — update event titles/times once confirmed)
  events: [
    {
      id: "day1",
      title: "Wedding Celebrations — Day 1",
      arabicSubtitle: "بِإِذْنِ اللَّهِ",
      dateGregorian: "Saturday, 20 March 2027",
      dateHijri: "11 Shawwal 1448 AH*",
      time: "Evening (Time to be confirmed)",
      venueName: "JVS Palace",
      address: "Lepakshi Road, Srikantapuram, Hindupur - 515201",
      dressCode: "",
      note: "Join us with your family to begin the blessed celebrations.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=JVS+Palace,+Lepakshi+Road,+Srikantapuram,+Hindupur+515201",
      mapEmbedUrl: "",
      calendarStart: "20270320T180000",
      calendarEnd: "20270320T220000"
    },
    {
      id: "nikah",
      title: "Nikah & Wedding Ceremony",
      arabicSubtitle: "عقد النكاح",
      dateGregorian: "Sunday, 21 March 2027",
      dateHijri: "12 Shawwal 1448 AH*",
      time: "Morning (Time to be confirmed)",
      venueName: "JVS Palace",
      address: "Lepakshi Road, Srikantapuram, Hindupur - 515201",
      dressCode: "",
      note: "Nikah ceremony followed by Dua & wedding feast.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=JVS+Palace,+Lepakshi+Road,+Srikantapuram,+Hindupur+515201",
      mapEmbedUrl: "",
      calendarStart: "20270321T100000",
      calendarEnd: "20270321T150000"
    }
  ],

  // Guest / parking / privacy note shown in Venue section
  arrivalNote:
    "*Hijri dates are approximate and subject to moon sighting. Kindly keep A.R. Afreen Taj & Mohammed Ali in your prayers (duas). No-photography reminder: please respect family privacy during the ceremony.",

  // Scratch-to-Reveal surprise card (shown after Venue)
  scratchCard: {
    eyebrow: "A Little Surprise",
    heading: "Scratch to Reveal",
    instruction: "Touch & scratch the heart",
    revealHeading: "You're Invited!",
    coupleLine: "A.R. Afreen Taj & Mohammed Ali",
    dateLine: "20 & 21 March 2027",
    message:
      "With the blessings of Allah (SWT) and the love of our families, we joyfully invite you to bless A.R. Afreen Taj and Mohammed Ali as they begin their forever."
  },

  // Footer Dua & closing
  duaArabic: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  duaTranslation:
    "“May Allah bless you both, shower His blessings upon you, and unite you together in goodness.”",
  closingLine: "Your presence and heartfelt duas are the greatest gifts we could ask for.",
  shareMessage:
    "Assalamu Alaikum! A. Rahamathulla & A.R. Mubeen Taj warmly invite you and your family to the wedding of A.R. Afreen Taj with Mohammed Ali on 20 & 21 March 2027 at JVS Palace, Hindupur. View the invitation details here:"
};
