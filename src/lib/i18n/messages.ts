export const LOCALES = ["en", "te", "hi"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_KEY = "coachsphere.locale.v1";

const english = {
  language: "Language",
  english: "English",
  telugu: "Telugu",
  hindi: "Hindi",
  notifications: "Notifications",
  profile: "Profile",
  intakeEyebrow: "Conversational intake",
  intakeHeading: "Tell the coach the role, then the technologies.",
  intakeContinue: "Continue",
  intakeOpening: "Opening intake…",
  intakeSetup: "Choose a track first",
  dashboardCertificate: "Certificate",
  dashboardTrack: "Certificate track",
  dashboardIssue: "Issue certificate",
  dashboardMonth2: "Start month 2",
  dashboardMonth2Role: "Month 2 role",
  dashboardFeedback: "Mentor feedback",
  quizGrade: "Grade quiz",
  quizAgain: "Grade again",
  quizGrading: "Grading…",
  certificateCheck: "Certificate check",
  certificateMissing: "No certificate matches that id.",
  certificateLookup: "Looking up the certificate…",
  lessonCheck: "Check this lesson",
  lessonTab: "Lesson",
  quizTab: "Quiz",
  saveOffline: "Save for offline",
  curriculum: "Curriculum",
  lessonCoach: "Lesson coach",
  coachTitle: "Coach",
  chatSend: "Send",
  chatMessage: "Message the coach",
  reviewDeck: "Review deck",
  reviewShow: "Show due cards",
  reviewEmpty: "Nothing is due.",
  reviewSignIn: "Sign in to see questions you missed.",
  profileEyebrow: "Learner profile",
  profileEmpty: "Take a quiz to draw the radar.",
  settingsSignIn: "Sign in to see your profile.",
  adminLearners: "Learners",
  adminImport: "Import a lesson",
  adminQueue: "Review queue",
} as const;

export type MessageKey = keyof typeof english;

const telugu: Record<MessageKey, string> = {
  language: "భాష",
  english: "ఆంగ్లం",
  telugu: "తెలుగు",
  hindi: "హిందీ",
  notifications: "నోటిఫికేషన్లు",
  profile: "ప్రొఫైల్",
  intakeEyebrow: "సంభాషణ ఇన్‌టేక్",
  intakeHeading: "ముందు పాత్ర చెప్పండి, తర్వాత సాంకేతికతలు.",
  intakeContinue: "కొనసాగించు",
  intakeOpening: "ఇన్‌టేక్ తెరుస్తోంది…",
  intakeSetup: "ముందు ఒక ట్రాక్ ఎంచుకోండి",
  dashboardCertificate: "సర్టిఫికెట్",
  dashboardTrack: "సర్టిఫికెట్ ట్రాక్",
  dashboardIssue: "సర్టిఫికెట్ జారీ చేయి",
  dashboardMonth2: "రెండో నెల ప్రారంభించు",
  dashboardMonth2Role: "రెండో నెల పాత్ర",
  dashboardFeedback: "మెంటార్ సూచన",
  quizGrade: "క్విజ్ మూల్యాంకనం",
  quizAgain: "మళ్లీ మూల్యాంకనం",
  quizGrading: "మూల్యాంకనం జరుగుతోంది…",
  certificateCheck: "సర్టిఫికెట్ తనిఖీ",
  certificateMissing: "ఆ ఐడీకి సర్టిఫికెట్ లేదు.",
  certificateLookup: "సర్టిఫికెట్ వెతుకుతోంది…",
  lessonCheck: "ఈ పాఠాన్ని తనిఖీ చేయండి",
  lessonTab: "పాఠం",
  quizTab: "క్విజ్",
  saveOffline: "ఆఫ్‌లైన్‌కు భద్రపరచు",
  curriculum: "పాఠ్యాంశం",
  lessonCoach: "పాఠ కోచ్",
  coachTitle: "కోచ్",
  chatSend: "పంపు",
  chatMessage: "కోచ్‌కు సందేశం",
  reviewDeck: "రివ్యూ డెక్",
  reviewShow: "గడువు కార్డులు చూపు",
  reviewEmpty: "ఏదీ గడువు కాలేదు.",
  reviewSignIn: "మీరు తప్పిన ప్రశ్నలు చూడటానికి సైన్ ఇన్ చేయండి.",
  profileEyebrow: "అభ్యాసకుడి ప్రొఫైల్",
  profileEmpty: "రాడార్ గీయడానికి ఒక క్విజ్ రాయండి.",
  settingsSignIn: "ప్రొఫైల్ చూడటానికి సైన్ ఇన్ చేయండి.",
  adminLearners: "అభ్యాసకులు",
  adminImport: "పాఠాన్ని దిగుమతి చేయి",
  adminQueue: "సమీక్ష వరుస",
};

const hindi: Record<MessageKey, string> = {
  language: "भाषा",
  english: "अंग्रेज़ी",
  telugu: "तेलुगु",
  hindi: "हिन्दी",
  notifications: "सूचनाएँ",
  profile: "प्रोफ़ाइल",
  intakeEyebrow: "बातचीत से प्रवेश",
  intakeHeading: "पहले भूमिका बताइए, फिर तकनीकें.",
  intakeContinue: "आगे बढ़ें",
  intakeOpening: "प्रवेश खुल रहा है…",
  intakeSetup: "पहले एक ट्रैक चुनें",
  dashboardCertificate: "प्रमाणपत्र",
  dashboardTrack: "प्रमाणपत्र ट्रैक",
  dashboardIssue: "प्रमाणपत्र जारी करें",
  dashboardMonth2: "दूसरा महीना शुरू करें",
  dashboardMonth2Role: "दूसरे महीने की भूमिका",
  dashboardFeedback: "मेंटर की टिप्पणी",
  quizGrade: "क्विज़ जाँचें",
  quizAgain: "फिर से जाँचें",
  quizGrading: "जाँच हो रही है…",
  certificateCheck: "प्रमाणपत्र जाँच",
  certificateMissing: "उस आईडी का कोई प्रमाणपत्र नहीं मिला.",
  certificateLookup: "प्रमाणपत्र खोजा जा रहा है…",
  lessonCheck: "इस पाठ की जाँच करें",
  lessonTab: "पाठ",
  quizTab: "क्विज़",
  saveOffline: "ऑफ़लाइन सहेजें",
  curriculum: "पाठ्यक्रम",
  lessonCoach: "पाठ का कोच",
  coachTitle: "कोच",
  chatSend: "भेजें",
  chatMessage: "कोच को संदेश",
  reviewDeck: "दोहराव की गड्डी",
  reviewShow: "बाकी कार्ड दिखाएँ",
  reviewEmpty: "कुछ भी बाकी नहीं है.",
  reviewSignIn: "छूटे सवाल देखने के लिए साइन इन करें.",
  profileEyebrow: "शिक्षार्थी प्रोफ़ाइल",
  profileEmpty: "रडार के लिए एक क्विज़ दें.",
  settingsSignIn: "प्रोफ़ाइल देखने के लिए साइन इन करें.",
  adminLearners: "शिक्षार्थी",
  adminImport: "पाठ आयात करें",
  adminQueue: "समीक्षा कतार",
};

const catalogs: Record<Locale, Record<MessageKey, string>> = {
  en: english,
  te: telugu,
  hi: hindi,
};

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "te" || value === "hi";
}

export function translate(locale: string, key: MessageKey): string {
  const language = isLocale(locale) ? locale : "en";
  return catalogs[language][key] ?? english[key];
}

export function missingCatalogKeys(locale: Locale): MessageKey[] {
  const catalog = catalogs[locale];
  return (Object.keys(english) as MessageKey[]).filter((key) => !catalog[key]?.trim());
}
