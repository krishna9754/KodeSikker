import type { UiLanguage } from '../types';

export const UI_LANGUAGE_OPTIONS: { id: UiLanguage; label: string; short: string; flag: string }[] = [
  { id: 'hinglish', label: 'Hinglish', short: 'Hinglish', flag: '🇮🇳' },
  { id: 'en', label: 'English', short: 'EN', flag: '🌐' },
  { id: 'hi', label: 'हिन्दी (Hindi)', short: 'हिन्दी', flag: '🇮🇳' },
  { id: 'ta', label: 'தமிழ் (Tamil)', short: 'தமிழ்', flag: '🇮🇳' },
  { id: 'te', label: 'తెలుగు (Telugu)', short: 'తెలుగు', flag: '🇮🇳' },
  { id: 'kn', label: 'ಕನ್ನಡ (Kannada)', short: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { id: 'bn', label: 'বাংলা (Bengali)', short: 'বাংলা', flag: '🇮🇳' },
];

export interface UiStrings {
  nav: {
    map: string;
    study: string;
    arena: string;
    stacklab: string;
    videos: string;
    exams: string;
    projects: string;
    bughunt: string;
    firebase: string;
  };
  hero: {
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    videoBtn: string;
    bugHuntBtn: string;
    projectsBtn: string;
  };
  stats: {
    questsDone: string;
    examsPassed: string;
    bugsCaught: string;
    badgesEarned: string;
    takeTest: string;
  };
  resume: {
    badge: string;
    draftSaved: string;
    hint: string;
    button: string;
  };
  map: {
    selectedWorld: string;
    questMapSuffix: string;
    badgesTitle: string;
    mistakesTitle: string;
    cleanRecord: string;
    cleanRecordSub: string;
  };
  arena: {
    backToMap: string;
    watchVideo: string;
    hideVideo: string;
    stageLearn: string;
    stageCode: string;
    stageQuiz: string;
    checkRun: string;
    showHints: string;
    hideHints: string;
    startCodeBattle: string;
    nextQuest: string;
  };
  study: {
    badge: string;
    startFromZero: string;
    allTopics: string;
    basicsHeading: string;
    openFullBasics: string;
    avoidLabel: string;
    bestExample: string;
    solvedQa: string;
    practiceBtn: string;
    viewAll: string;
    pageMode: string;
    listen: string;
    stop: string;
    compactSub: string;
  };
  footer: string;
}

const DICTIONARY: Record<UiLanguage, UiStrings> = {
  hinglish: {
    nav: {
      map: 'Quest Map',
      study: 'Study Notes',
      arena: 'Code Arena',
      stacklab: 'Stack Lab',
      videos: 'Videos',
      exams: 'Pro Tests',
      projects: 'Projects',
      bughunt: 'Bug Hunt',
      firebase: 'Cloud Data',
    },
    hero: {
      titlePrefix: 'Har Coding Language ko',
      titleHighlight: 'Game Ki Tarah',
      titleSuffix: 'Seekho!',
      subtitle:
        'Kotlin, Jetpack Compose, Next.js, Express, DSA, Python, JS, Java, C++, Rust, Flutter & SQL — apni language chuno, galtiyon par live Hinglish hints paao, videos dekho aur XP kamao!',
      videoBtn: 'Video Tutor',
      bugHuntBtn: 'Bug Hunt',
      projectsBtn: 'App Projects',
    },
    stats: {
      questsDone: 'Quests Done',
      examsPassed: 'Exams Passed',
      bugsCaught: 'Bugs Caught',
      badgesEarned: 'Badges Earned',
      takeTest: 'Pro test do →',
    },
    resume: {
      badge: '▶ Continue Where You Left Off',
      draftSaved: 'Draft Saved',
      hint: 'Wahin se start hoga jahan tumne back kiya tha!',
      button: 'Resume Now',
    },
    map: {
      selectedWorld: 'Selected Learning World',
      questMapSuffix: 'Quest Map',
      badgesTitle: 'Achievement Badges',
      mistakesTitle: 'Recent Mistakes Log',
      cleanRecord: 'Clean Record!',
      cleanRecordSub: 'Jab bhi Code Arena me galti hogi, hum yahan save karenge taaki revision easy rahe.',
    },
    arena: {
      backToMap: 'Back to Map',
      watchVideo: 'Stuck? Watch Video',
      hideVideo: 'Hide Video Help',
      stageLearn: '1. Learn',
      stageCode: '2. Code Battle',
      stageQuiz: '3. Mini Quiz',
      checkRun: 'Check & Run Code',
      showHints: 'Show Hints',
      hideHints: 'Hide Hints',
      startCodeBattle: 'Start Code Battle ⚔️',
      nextQuest: 'Next Quest →',
    },
    study: {
      badge: 'Zero-to-Hero Study Notes • No Quiz Pressure',
      startFromZero: 'Start from Zero',
      allTopics: 'All Topics',
      basicsHeading: 'Absolute Beginner Basics (Hello World → Advanced)',
      openFullBasics: 'Open full syllabus',
      avoidLabel: 'Avoid',
      bestExample: 'Best Complete Example',
      solvedQa: 'Solved Interview Q&A',
      practiceBtn: 'Practice →',
      viewAll: 'View All',
      pageMode: 'Page Mode',
      listen: 'Listen',
      stop: 'Stop',
      compactSub: 'Complete basic-to-advanced notes with pagination — zero endless scrolling!',
    },
    footer: 'Kode Sikker • 29 Languages & Frameworks • Hindi, Hinglish, English, Tamil, Telugu & more',
  },
  en: {
    nav: {
      map: 'Quest Map',
      study: 'Study Notes',
      arena: 'Code Arena',
      stacklab: 'Stack Lab',
      videos: 'Videos',
      exams: 'Pro Tests',
      projects: 'Projects',
      bughunt: 'Bug Hunt',
      firebase: 'Cloud Data',
    },
    hero: {
      titlePrefix: 'Master Every Coding Language',
      titleHighlight: 'Like a Game',
      titleSuffix: '!',
      subtitle:
        'Kotlin, Jetpack Compose, Next.js, Express, DSA, Python, JS, Java, C++, Rust, Flutter & SQL — pick your track, get instant mistake feedback, watch tutorials, and earn XP!',
      videoBtn: 'Video Tutor',
      bugHuntBtn: 'Bug Hunt',
      projectsBtn: 'App Projects',
    },
    stats: {
      questsDone: 'Quests Done',
      examsPassed: 'Exams Passed',
      bugsCaught: 'Bugs Caught',
      badgesEarned: 'Badges Earned',
      takeTest: 'Take pro test →',
    },
    resume: {
      badge: '▶ Continue Where You Left Off',
      draftSaved: 'Draft Saved',
      hint: 'Pick up at the exact quest, stage, and code draft you left!',
      button: 'Resume Now',
    },
    map: {
      selectedWorld: 'Selected Learning World',
      questMapSuffix: 'Quest Map',
      badgesTitle: 'Achievement Badges',
      mistakesTitle: 'Recent Mistakes Log',
      cleanRecord: 'Clean Record!',
      cleanRecordSub: 'Whenever you make a mistake in Code Arena, we log it here for quick review.',
    },
    arena: {
      backToMap: 'Back to Map',
      watchVideo: 'Stuck? Watch Video',
      hideVideo: 'Hide Video Help',
      stageLearn: '1. Learn',
      stageCode: '2. Code Battle',
      stageQuiz: '3. Mini Quiz',
      checkRun: 'Check & Run Code',
      showHints: 'Show Hints',
      hideHints: 'Hide Hints',
      startCodeBattle: 'Start Code Battle ⚔️',
      nextQuest: 'Next Quest →',
    },
    study: {
      badge: 'Zero-to-Hero Study Notes • No Quiz Pressure',
      startFromZero: 'Start from Zero',
      allTopics: 'All Topics',
      basicsHeading: 'Complete Syllabus (Basics → Advanced)',
      openFullBasics: 'Open full syllabus',
      avoidLabel: 'Avoid',
      bestExample: 'Best Complete Example',
      solvedQa: 'Solved Interview Q&A',
      practiceBtn: 'Practice →',
      viewAll: 'View All',
      pageMode: 'Page Mode',
      listen: 'Listen',
      stop: 'Stop',
      compactSub: 'Complete basic-to-advanced notes with pagination — zero endless scrolling.',
    },
    footer: 'Kode Sikker • 29 Languages & Frameworks • Gamified Coding Academy',
  },
  hi: {
    nav: {
      map: 'क्वेस्ट मैप',
      study: 'स्टडी नोट्स',
      arena: 'कोड एरीना',
      stacklab: 'स्टैक लैब',
      videos: 'वीडियो',
      exams: 'प्रो टेस्ट',
      projects: 'प्रोजेक्ट्स',
      bughunt: 'बग हंट',
      firebase: 'क्लाउड डेटा',
    },
    hero: {
      titlePrefix: 'हर कोडिंग भाषा को',
      titleHighlight: 'गेम की तरह',
      titleSuffix: 'सीखें!',
      subtitle:
        'Kotlin, Compose, Next.js, Express, DSA, Python, JS, Java, C++, Rust, Flutter और SQL — अपनी भाषा चुनें, तुरंत गलतियों के सुझाव पाएं, वीडियो देखें और XP कमाएं!',
      videoBtn: 'वीडियो ट्यूटर',
      bugHuntBtn: 'बग हंट',
      projectsBtn: 'प्रोजेक्ट्स',
    },
    stats: {
      questsDone: 'पूर्ण क्वेस्ट',
      examsPassed: 'पास परीक्षाएं',
      bugsCaught: 'पकड़े गए बग्स',
      badgesEarned: 'मिले बैज',
      takeTest: 'टेस्ट दें →',
    },
    resume: {
      badge: '▶ जहाँ छोड़ा था वहीं से जारी रखें',
      draftSaved: 'ड्राफ्ट सुरक्षित',
      hint: 'उसी क्वेस्ट, स्टेज और कोड ड्राफ्ट से शुरू होगा जहाँ आपने छोड़ा था!',
      button: 'अभी जारी रखें',
    },
    map: {
      selectedWorld: 'चयनित लर्निंग ट्रैक',
      questMapSuffix: 'क्वेस्ट मैप',
      badgesTitle: 'अचीवमेंट बैज',
      mistakesTitle: 'हाल की गलतियाँ',
      cleanRecord: 'शानदार रिकॉर्ड!',
      cleanRecordSub: 'कोड एरीना में की गई गलतियाँ रिवीजन के लिए यहाँ दिखेंगी।',
    },
    arena: {
      backToMap: 'मैप पर लौटें',
      watchVideo: 'अटक गए? वीडियो देखें',
      hideVideo: 'वीडियो छुपाएं',
      stageLearn: '1. सीखें',
      stageCode: '2. कोड बैटल',
      stageQuiz: '3. मिनी क्विज़',
      checkRun: 'कोड चेक और रन करें',
      showHints: 'हिंट देखें',
      hideHints: 'हिंट छुपाएं',
      startCodeBattle: 'कोड बैटल शुरू करें ⚔️',
      nextQuest: 'अगला क्वेस्ट →',
    },
    study: {
      badge: 'जीरो-टू-हीरो स्टडी नोट्स • बिना क्विज़ दबाव',
      startFromZero: 'जीरो से शुरू',
      allTopics: 'सभी टॉपिक्स',
      basicsHeading: 'पूर्ण सिलेबस (बेसिक से एडवांस)',
      openFullBasics: 'पूरा सिलेबस खोलें',
      avoidLabel: 'बचें',
      bestExample: 'सर्वश्रेष्ठ पूरा उदाहरण',
      solvedQa: 'हल किए गए इंटरव्यू प्रश्न',
      practiceBtn: 'अभ्यास →',
      viewAll: 'सभी देखें',
      pageMode: 'पेज मोड',
      listen: 'सुनें',
      stop: 'रोकें',
      compactSub: 'पेजिनेशन के साथ बेसिक से एडवांस तक पूरे नोट्स!',
    },
    footer: 'Kode Sikker • 29 भाषाएं और फ्रेमवर्क • हिन्दी, Hinglish, English, Tamil, Telugu',
  },
  ta: {
    nav: {
      map: 'குவெஸ்ட் மேப்',
      study: 'படிப்பு',
      arena: 'கோட் அரீனா',
      stacklab: 'ஸ்டாக் லேಬ್',
      videos: 'வீடியோக்கள்',
      exams: 'தேர்வுகள்',
      projects: 'திட்டங்கள்',
      bughunt: 'பக் ஹன்ட்',
      firebase: 'கிளவுட் டேட்டா',
    },
    hero: {
      titlePrefix: 'ஒவ்வொரு கோடிங் மொழியையும்',
      titleHighlight: 'விளையாட்டு போல',
      titleSuffix: 'கற்றுக்கொள்ளுங்கள்!',
      subtitle:
        'Kotlin, Compose, Next.js, Express, DSA, Python, JS, Java, C++, Rust, Flutter & SQL — உடனடி தவறு திருத்தம், வீடியோ பாடம் மற்றும் XP!',
      videoBtn: 'வீடியோ பாடம்',
      bugHuntBtn: 'பக் ஹன்ட்',
      projectsBtn: 'திட்டங்கள்',
    },
    stats: {
      questsDone: 'முடித்தவை',
      examsPassed: 'தேர்ச்சி',
      bugsCaught: 'பிடித்த பக்ஸ்',
      badgesEarned: 'பேட்ஜ்கள்',
      takeTest: 'தேர்வு எழுது →',
    },
    resume: {
      badge: '▶ விட்ட இடத்திலிருந்து தொடரவும்',
      draftSaved: 'சேமிக்கப்பட்டது',
      hint: 'நீங்கள் கடைசியாக விட்ட அதே இடத்திலிருந்து தொடங்குங்கள்!',
      button: 'தொடரவும்',
    },
    map: {
      selectedWorld: 'தேர்ந்தெடுத்த மொழி',
      questMapSuffix: 'குவெஸ்ட் மேப்',
      badgesTitle: 'சாதனை பேட்ஜ்கள்',
      mistakesTitle: 'சமீபத்திய தவறுகள்',
      cleanRecord: 'சுத்தமான பதிவு!',
      cleanRecordSub: 'கோட் அரீனா தவறுகள் திருத்தத்திற்கு இங்கே சேமிக்கப்படும்.',
    },
    arena: {
      backToMap: 'மேப் திரும்பு',
      watchVideo: 'சந்தேகமா? வீடியோ பார்',
      hideVideo: 'வீடியோ மறை',
      stageLearn: '1. கற்கவும்',
      stageCode: '2. கோட் போர்',
      stageQuiz: '3. வினாடி வினா',
      checkRun: 'சரிபார்த்து இயக்கு',
      showHints: 'குறிப்புகள்',
      hideHints: 'மறை',
      startCodeBattle: 'தொடங்கு ⚔️',
      nextQuest: 'அடுத்தது →',
    },
    study: {
      badge: 'Zero-to-Hero Notes',
      startFromZero: 'அடிப்படையிலிருந்து',
      allTopics: 'அனைத்து தலைப்புகள்',
      basicsHeading: 'முழு பாடத்திட்டம் (அடிப்படை → மேம்பட்ட)',
      openFullBasics: 'முழுமையாக திற',
      avoidLabel: 'தவிர்க்கவும்',
      bestExample: 'சிறந்த உதாரணம்',
      solvedQa: 'நேர்காணல் கேள்விகள்',
      practiceBtn: 'பயிற்சி →',
      viewAll: 'அனைத்தும்',
      pageMode: 'பக்க முறை',
      listen: 'கேள்',
      stop: 'நிறுத்து',
      compactSub: 'அடிப்படை முதல் மேம்பட்ட நிலை வரை முழு குறிப்புகள்.',
    },
    footer: 'Kode Sikker • 29 மொழிகள் & கட்டமைப்புகள்',
  },
  te: {
    nav: {
      map: 'క్వెస్ట్ మ్యాప్',
      study: 'స్టడీ నోట్స్',
      arena: 'కోడ్ అరీనా',
      stacklab: 'స్టాక్ ల్యాబ్',
      videos: 'వీడియోలు',
      exams: 'పరీక్షలు',
      projects: 'ప్రాజెక్ట్స్',
      bughunt: 'బగ్ హంట్',
      firebase: 'క్లౌడ్ డేటా',
    },
    hero: {
      titlePrefix: 'ప్రతి కోడింగ్ భాషను',
      titleHighlight: 'గేమ్ లాగా',
      titleSuffix: 'నేర్చుకోండి!',
      subtitle:
        'Kotlin, Compose, Next.js, Express, DSA, Python, JS, Java, C++, Rust, Flutter & SQL — తక్షణ లోపాల సూచనలు, వీడియో ట్యుటోరియల్స్ మరియు XP!',
      videoBtn: 'వీడియో ట్యూటర్',
      bugHuntBtn: 'బగ్ హంట్',
      projectsBtn: 'ప్రాజెక్ట్స్',
    },
    stats: {
      questsDone: 'పూర్తి అయినవి',
      examsPassed: 'పాస్ పరీక్షలు',
      bugsCaught: 'పట్టిన బగ్స్',
      badgesEarned: 'బ్యాడ్జీలు',
      takeTest: 'టెస్ట్ రాయండి →',
    },
    resume: {
      badge: '▶ ఆపిన చోటు నుండి కొనసాగించండి',
      draftSaved: 'డ్రాఫ్ట్ సేవ్ అయింది',
      hint: 'మీరు చివరిగా వదిలిన క్వెస్ట్ & కోడ్ నుండే ప్రారంభం!',
      button: 'కొనసాగించు',
    },
    map: {
      selectedWorld: 'ఎంచుకున్న భాష',
      questMapSuffix: 'క్వెస్ట్ మ్యాప్',
      badgesTitle: 'బ్యాడ్జీలు',
      mistakesTitle: 'ఇటీవలి తప్పులు',
      cleanRecord: 'క్లీన్ రికార్డ్!',
      cleanRecordSub: 'కోడ్ అరీనా లోపాలు రివిజన్ కోసం ఇక్కడ కనిపిస్తాయి.',
    },
    arena: {
      backToMap: 'మ్యాప్‌కి వెళ్ళు',
      watchVideo: 'సందేహమా? వీడియో చూడండి',
      hideVideo: 'వీడియో దాచు',
      stageLearn: '1. నేర్చుకోండి',
      stageCode: '2. కోడ్ బ్యాటిల్',
      stageQuiz: '3. క్విజ్',
      checkRun: 'కోడ్ చెక్ & రన్',
      showHints: 'హింట్స్ చూడు',
      hideHints: 'దాచు',
      startCodeBattle: 'ప్రారంభించు ⚔️',
      nextQuest: 'తర్వాతిది →',
    },
    study: {
      badge: 'Zero-to-Hero Notes',
      startFromZero: 'జీరో నుండి ప్రారంభం',
      allTopics: 'అన్ని టాపిక్స్',
      basicsHeading: 'పూర్తి సిలబస్ (బేసిక్ → అడ్వాన్స్)',
      openFullBasics: 'పూర్తిగా చూడు',
      avoidLabel: 'నివారించండి',
      bestExample: 'ఉత్తమ ఉదాహరణ',
      solvedQa: 'ఇంటర్వ్యూ ప్రశ్నలు',
      practiceBtn: 'ప్రాక్టీస్ →',
      viewAll: 'అన్నీ చూడు',
      pageMode: 'పేజ్ మోడ్',
      listen: 'వినండి',
      stop: 'ఆపు',
      compactSub: 'పేజినేషన్‌తో పూర్తి బేసిక్ నుండి అడ్వాన్స్ నోట్స్.',
    },
    footer: 'Kode Sikker • 29 భాషలు & ఫ్రేమ్‌వర్క్‌లు',
  },
  kn: {
    nav: {
      map: 'ಕ್ವೆಸ್ಟ್ ಮ್ಯಾಪ್',
      study: 'ಸ್ಟಡಿ ನೋಟ್ಸ್',
      arena: 'ಕೋಡ್ ಅರೀನಾ',
      stacklab: 'ಸ್ಟ್ಯಾಕ್ ಲ್ಯಾಬ್',
      videos: 'ವೀಡಿಯೋಗಳು',
      exams: 'ಪರೀಕ್ಷೆಗಳು',
      projects: 'ಪ್ರಾಜೆಕ್ಟ್ಸ್',
      bughunt: 'ಬಗ್ ಹಂಟ್',
      firebase: 'ಕ್ಲೌಡ್ ಡೇಟಾ',
    },
    hero: {
      titlePrefix: 'ಪ್ರತಿ ಕೋಡಿಂಗ್ ಭಾಷೆಯನ್ನು',
      titleHighlight: 'ಗೇಮ್ ತರಹ',
      titleSuffix: 'ಕಲಿಯಿರಿ!',
      subtitle:
        'Kotlin, Compose, Next.js, Express, DSA, Python, JS, Java, C++, Rust, Flutter & SQL — ತಕ್ಷಣದ ಸಲಹೆಗಳು, ವೀಡಿಯೋ ಪಾಠಗಳು ಮತ್ತು XP!',
      videoBtn: 'ವೀಡಿಯೋ ಟ್ಯೂಟರ್',
      bugHuntBtn: 'ಬಗ್ ಹಂಟ್',
      projectsBtn: 'ಪ್ರಾಜೆಕ್ಟ್ಸ್',
    },
    stats: {
      questsDone: 'ಪೂರ್ಣಗೊಂಡವು',
      examsPassed: 'ಪಾಸ್ ಪರೀಕ್ಷೆ',
      bugsCaught: 'ಹಿಡಿದ ಬಗ್ಸ್',
      badgesEarned: 'ಬ್ಯಾಡ್ಜ್‌ಗಳು',
      takeTest: 'ಟೆಸ್ಟ್ ತೆಗೆದುಕೊಳ್ಳಿ →',
    },
    resume: {
      badge: '▶ ನಿಲ್ಲಿಸಿದಲ್ಲಿಂದ ಮುಂದುವರಿಸಿ',
      draftSaved: 'ಡ್ರಾಫ್ಟ್ ಸೇವ್',
      hint: 'ನೀವು ಬಿಟ್ಟ ಅದೇ ಕ್ವೆಸ್ಟ್ ಮತ್ತು ಕೋಡ್‌ನಿಂದ ಪ್ರಾರಂಭ!',
      button: 'ಮುಂದುವರಿಸಿ',
    },
    map: {
      selectedWorld: 'ಆಯ್ದ ಭಾಷೆ',
      questMapSuffix: 'ಕ್ವೆಸ್ಟ್ ಮ್ಯಾಪ್',
      badgesTitle: 'ಬ್ಯಾಡ್ಜ್‌ಗಳು',
      mistakesTitle: 'ಇತ್ತೀಚಿನ ತಪ್ಪುಗಳು',
      cleanRecord: 'ಕ್ಲೀನ್ ರೆಕಾರ್ಡ್!',
      cleanRecordSub: 'ನಿಮ್ಮ ತಪ್ಪುಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    },
    arena: {
      backToMap: 'ಮ್ಯಾಪ್‌ಗೆ ಹಿಂತಿರುಗಿ',
      watchVideo: 'ಸಂದೇಹವೇ? ವೀಡಿಯೋ ನೋಡಿ',
      hideVideo: 'ಮರೆಮಾಡಿ',
      stageLearn: '1. ಕಲಿಯಿರಿ',
      stageCode: '2. ಕೋಡ್ ಬ್ಯಾಟಲ್',
      stageQuiz: '3. ಕ್ವಿಜ್',
      checkRun: 'ಚೆಕ್ & ರನ್',
      showHints: 'ಸುಳಿವುಗಳು',
      hideHints: 'ಮರೆಮಾಡಿ',
      startCodeBattle: 'ಪ್ರಾರಂಭಿಸಿ ⚔️',
      nextQuest: 'ಮುಂದಿನದು →',
    },
    study: {
      badge: 'Zero-to-Hero Notes',
      startFromZero: 'ಮೂಲದಿಂದ ಪ್ರಾರಂಭ',
      allTopics: 'ಎಲ್ಲಾ ವಿಷಯಗಳು',
      basicsHeading: 'ಪೂರ್ಣ ಪಠ್ಯಕ್ರಮ (ಬೇಸಿಕ್ → ಅಡ್ವಾನ್ಸ್)',
      openFullBasics: 'ಪೂರ್ಣ ನೋಡಿ',
      avoidLabel: 'ತಪ್ಪಿಸಿ',
      bestExample: 'ಅತ್ಯುತ್ತಮ ಉದಾಹರಣೆ',
      solvedQa: 'ಸಂದರ್ಶನ ಪ್ರಶ್ನೆಗಳು',
      practiceBtn: 'ಅಭ್ಯಾಸ →',
      viewAll: 'ಎಲ್ಲಾ ನೋಡಿ',
      pageMode: 'ಪೇಜ್ ಮೋಡ್',
      listen: 'ಕೇಳಿ',
      stop: 'ನಿಲ್ಲಿಸಿ',
      compactSub: 'ಬೇಸಿಕ್ ನಿಂದ ಅಡ್ವಾನ್ಸ್ ವರೆಗೆ ಸಂಪೂರ್ಣ ನೋಟ್ಸ್.',
    },
    footer: 'Kode Sikker • 29 ಭಾಷೆಗಳು & ಫ್ರೇಮ್‌ವರ್ಕ್ಸ್',
  },
  bn: {
    nav: {
      map: 'কোয়েস্ট ম্যাপ',
      study: 'স্টাডি নোটস',
      arena: 'কোড অ্যারেনা',
      stacklab: 'স্ট্যাক ল্যাব',
      videos: 'ভিডিও',
      exams: 'পরীক্ষা',
      projects: 'প্রজেক্টস',
      bughunt: 'বাগ হান্ট',
      firebase: 'ক্লাউড ডেটা',
    },
    hero: {
      titlePrefix: 'প্রতিটি কোডিং ভাষা',
      titleHighlight: 'গেমের মতো',
      titleSuffix: 'শিখুন!',
      subtitle:
        'Kotlin, Compose, Next.js, Express, DSA, Python, JS, Java, C++, Rust, Flutter & SQL — ভুলের তাৎক্ষণিক সাহায্য, ভিডিও টিউটোরিয়াল ও XP!',
      videoBtn: 'ভিডিও টিউটর',
      bugHuntBtn: 'বাগ হান্ট',
      projectsBtn: 'প্রজেক্টস',
    },
    stats: {
      questsDone: 'সম্পন্ন',
      examsPassed: 'পাস পরীক্ষা',
      bugsCaught: 'ধরা বাগ',
      badgesEarned: 'ব্যাজ',
      takeTest: 'টেস্ট দিন →',
    },
    resume: {
      badge: '▶ যেখানে ছেড়েছিলেন সেখান থেকেই শুরু',
      draftSaved: 'ড্রাফট সেভ',
      hint: 'আপনার আগের কোয়েস্ট ও কোড ড্রাফট থেকেই শুরু হবে!',
      button: 'চালিয়ে যান',
    },
    map: {
      selectedWorld: 'নির্বাচিত ভাষা',
      questMapSuffix: 'কোয়েস্ট ম্যাপ',
      badgesTitle: 'অ্যাচিভমেন্ট ব্যাজ',
      mistakesTitle: 'সাম্প্রতিক ভুল',
      cleanRecord: 'পরিষ্কার রেকর্ড!',
      cleanRecordSub: 'কোড অ্যারেনার ভুলগুলি রিভিশনের জন্য এখানে থাকবে।',
    },
    arena: {
      backToMap: 'ম্যাপে ফিরুন',
      watchVideo: 'আটকে গেছেন? ভিডিও দেখুন',
      hideVideo: 'ভিডিও লুকান',
      stageLearn: '1. শিখুন',
      stageCode: '2. কোড ব্যাটল',
      stageQuiz: '3. কুইজ',
      checkRun: 'চেক ও রান করুন',
      showHints: 'হিন্টস',
      hideHints: 'লুকান',
      startCodeBattle: 'শুরু করুন ⚔️',
      nextQuest: 'পরবর্তী →',
    },
    study: {
      badge: 'Zero-to-Hero Notes',
      startFromZero: 'শূন্য থেকে শুরু',
      allTopics: 'সব টপিক',
      basicsHeading: 'সম্পূর্ণ সিলেবাস (বেসিক → অ্যাডভান্স)',
      openFullBasics: 'সম্পূর্ণ দেখুন',
      avoidLabel: 'এড়িয়ে চলুন',
      bestExample: 'সেরা উদাহরণ',
      solvedQa: 'ইন্টারভিউ প্রশ্নোত্তর',
      practiceBtn: 'অনুশীলন →',
      viewAll: 'সব দেখুন',
      pageMode: 'পেজ মোড',
      listen: 'শুনুন',
      stop: 'থামান',
      compactSub: 'পেজিনেশন সহ বেসিক থেকে অ্যাডভান্স নোটস।',
    },
    footer: 'Kode Sikker • 29 ভাষা ও ফ্রেমওয়ার্ক',
  },
};

export function getStrings(lang?: UiLanguage): UiStrings {
  return DICTIONARY[lang ?? 'hinglish'] ?? DICTIONARY.hinglish;
}
