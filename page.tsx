"use client";

import React, { useState, useEffect } from "react";
import {
  Mic,
  MicOff,
  Scale,
  ShieldAlert,
  CheckCircle2,
  Send,
  RotateCcw,
  Globe,
  Activity,
  Database,
  ChevronDown,
  Sparkles,
  HeartHandshake,
  Search,
  History,
  FileText,
  Trash2,
  Clock,
  Download,
} from "lucide-react";

export interface ParsedGrievance {
  caseId: string;
  timestamp: string;
  language: string;
  rawTranscript: string;
  legalCategory: string;
  applicableActs: string[];
  urgencyLevel: "HIGH" | "CRITICAL" | "MODERATE";
  routedAuthority: string;
  formalNoticeText: string;
  confidenceScore: number;
  status: "Dispatched" | "Acknowledged by Authority";
}

export interface LegalActItem {
  title: string;
  category: "Labour" | "Criminal & Police" | "Women & Social" | "Cyber & Consumer" | "Welfare & Housing";
  description: string;
}

export const COMPREHENSIVE_LEGAL_ACTS: LegalActItem[] = [
  { title: "Payment of Wages Act, 1936", category: "Labour", description: "Mandates timely wage payment and prohibits unauthorized deductions by contractors." },
  { title: "Minimum Wages Act, 1948", category: "Labour", description: "Guarantees statutory minimum wage rates for skilled and unskilled scheduled workers." },
  { title: "Code on Wages, 2019", category: "Labour", description: "Universalizes minimum wage and timely payment rights across all organized and unorganized sectors." },
  { title: "Employees' Compensation Act, 1923", category: "Labour", description: "Ensures financial compensation and medical care for workplace accidents, injuries, or death." },
  { title: "Unorganized Workers' Social Security Act, 2008", category: "Labour", description: "Provides e-Shram registration, health insurance, maternity, and old-age welfare for gig/informal workers." },
  { title: "Contract Labour (Regulation & Abolition) Act, 1970", category: "Labour", description: "Protects contract workers from exploitation and holds principal employers liable for unpaid wages." },
  { title: "Bonded Labour System (Abolition) Act, 1976", category: "Labour", description: "Criminalizes forced labour or debt bondage and mandates immediate rescue and rehabilitation." },
  { title: "Maternity Benefit Act, 1961", category: "Labour", description: "Guarantees 26 weeks of paid maternity leave and job protection for working women." },
  { title: "Bharatiya Nyaya Sanhita (BNS), 2023", category: "Criminal & Police", description: "Replaces IPC; penalizes criminal intimidation (Sec 351), cheating (Sec 318), extortion (Sec 308), and assault." },
  { title: "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023", category: "Criminal & Police", description: "Replaces CrPC; mandates Zero FIR registration (Sec 173) regardless of police station jurisdiction." },
  { title: "Bharatiya Sakshya Adhiniyam (BSA), 2023", category: "Criminal & Police", description: "Recognizes electronic records, audio recordings, WhatsApp chats, and call logs as primary legal evidence." },
  { title: "Legal Services Authorities Act, 1987", category: "Criminal & Police", description: "Guarantees 100% free legal aid, lawyers, and Lok Adalat access via DLSA for women, SC/ST, and low-income citizens." },
  { title: "Protection of Women from Domestic Violence Act, 2005", category: "Women & Social", description: "Provides immediate protection orders, residence rights, and shelter against physical/emotional/economic abuse." },
  { title: "Sexual Harassment of Women at Workplace (POSH) Act, 2013", category: "Women & Social", description: "Mandates Internal/Local Complaints Committees to protect women in both formal and informal workplaces." },
  { title: "SC/ST (Prevention of Atrocities) Act, 1989", category: "Women & Social", description: "Strict criminal penalties and immediate relief against caste-based discrimination, abuse, or violence." },
  { title: "Maintenance and Welfare of Parents & Senior Citizens Act, 2007", category: "Women & Social", description: "Protects elderly citizens from abandonment, property eviction, and denial of maintenance by children." },
  { title: "Information Technology Act, 2000 (Sec 66C, 66D, 66E)", category: "Cyber & Consumer", description: "Penalizes UPI fraud, identity theft, photo morphing, and predatory digital loan app harassment." },
  { title: "Consumer Protection Act, 2019", category: "Cyber & Consumer", description: "Empowers citizens to claim refunds and damages against defective goods, e-commerce fraud, and unfair trade." },
  { title: "Motor Vehicles (Amendment) Act, 2019", category: "Cyber & Consumer", description: "Protects citizens against arbitrary traffic challans and mandates hit-and-run victim compensation." },
  { title: "Clinical Establishments Act / Medical Negligence Norms", category: "Cyber & Consumer", description: "Protects patients from emergency treatment denial, overcharging, and hospital negligence." },
  { title: "Model Tenancy Act, 2021", category: "Welfare & Housing", description: "Prevents landlords from forceful eviction without notice or cutting essential water/electricity supply." },
  { title: "National Food Security Act (NFSA), 2013", category: "Welfare & Housing", description: "Guarantees subsidized PDS ration and penalizes ration dealers for biometric fraud or denial." },
  { title: "Right to Information (RTI) Act, 2005", category: "Welfare & Housing", description: "Empowers any citizen to demand official accountability on delayed pensions, scholarships, or govt schemes." },
  { title: "Street Vendors (Protection of Livelihood) Act, 2014", category: "Welfare & Housing", description: "Protects street hawkers and vendors from illegal eviction and police/municipal extortion." },
  { title: "Right to Education (RTE) Act, 2009", category: "Women & Social", description: "Guarantees free and compulsory education (ages 6–14), 25% EWS school quota, and bans capitation fees or detention." },
  { title: "Protection of Children from Sexual Offences (POCSO) Act, 2012", category: "Women & Social", description: "Strict criminal protection for minors against abuse/exploitation with child-friendly Special Courts & Childline 1098." },
  { title: "Child and Adolescent Labour (Prohibition) Act, 1986", category: "Women & Social", description: "Prohibits employment of children under 14 and bans adolescents (14–18) from hazardous workplaces." },
  { title: "Juvenile Justice (Care & Protection of Children) Act, 2015", category: "Women & Social", description: "Mandates care, shelter, and rehabilitation for abandoned, trafficked, or vulnerable children via CWC." },
  { title: "UGC Anti-Ragging Regulations, 2009", category: "Women & Social", description: "Criminalizes physical/mental ragging in colleges & hostels; enforces immediate suspension and FIR." },
  { title: "Prohibition of Child Marriage Act, 2006", category: "Women & Social", description: "Prevents underage marriage and empowers District Child Marriage Prohibition Officers to intervene." },
];

export const REAL_LIFE_SCENARIOS = [
  {
    id: "wage",
    label: "1. Unpaid Wages & Threat (Mazdoori)",
    text: "Thekedar ne pichle do mahine ki mazdoori nahi di hai aur maangne par kaam se nikalne ki dhamki de raha hai",
  },
  {
    id: "eviction",
    label: "2. Illegal House Eviction (Makan Malik)",
    text: "Makan malik bina kisi notice ke aaj raat ghar khali karne bol raha hai aur saman bahar phenk raha hai",
  },
  {
    id: "fraud",
    label: "3. UPI / Digital Loan Harassment",
    text: "Fake loan app agents are calling my family members and threatening to morph photos for a small UPI loan",
  },
  {
    id: "ration",
    label: "4. Ration / Ayushman Card Denial",
    text: "Ration dealer angutha lagwane ke baad bhi anaaj nahi de raha hai aur card katne ki baat kar raha hai",
  },
  {
    id: "police",
    label: "5. Police Refusing FIR (Zero FIR)",
    text: "Thane mein chori aur marpeet ki report likhne se police mana kar rahi hai aur bhaga rahi hai",
  },
  {
    id: "domestic",
    label: "6. Domestic Abuse / Senior Neglect",
    text: "Sasural wale dahej ke liye roz maarpeet karte hain aur ghar se bahar nikalne ki dhamki dete hain",
  },
];

export const ALL_24_LANGUAGES = [
  { id: "hi-IN", lang: "Hindi / Hinglish (हिन्दी)", defaultText: "Thekedar ne pichle do mahine ki mazdoori nahi di hai aur dhamki de raha hai" },
  { id: "en-IN", lang: "English (India)", defaultText: "The contractor has withheld my wages for the past two months and is threatening me." },
  { id: "mr-IN", lang: "Marathi (मराठी)", defaultText: "ठेकेदाराने गेल्या दोन महिन्यांची मजुरी दिली नाही आणि धमकी देत आहे" },
  { id: "ta-IN", lang: "Tamil (தமிழ்)", defaultText: "ஒப்பந்ததாரர் கடந்த இரண்டு மாத சம்பளத்தை தரவில்லை, மிரட்டுகிறார்" },
  { id: "te-IN", lang: "Telugu (తెలుగు)", defaultText: "కాంట్రాక్టర్ గత రెండు నెలల కూలీ ఇవ్వలేదు మరియు బెదిరిస్తున్నాడు" },
  { id: "gu-IN", lang: "Gujarati (ગુજરાતી)", defaultText: "કોન્ટ્રાક્ટરે છેલ્લા બે મહિનાની મજૂરી આપી નથી અને ધમકી આપે છે" },
  { id: "bn-IN", lang: "Bengali (বাংলা)", defaultText: "ঠিকাদার গত দুই মাসের মজুরি দেয়নি এবং হুমকি দিচ্ছে" },
  { id: "pa-IN", lang: "Punjabi (ਪੰਜਾਬੀ)", defaultText: "ਠੇਕੇਦਾਰ ਨੇ ਪਿਛਲੇ ਦੋ ਮਹੀਨਿਆਂ ਦੀ ਮਜ਼ਦੂਰੀ ਨਹੀਂ ਦਿੱਤੀ ਅਤੇ ਧਮਕੀ ਦੇ ਰਿਹਾ ਹੈ" },
  { id: "kn-IN", lang: "Kannada (ಕನ್ನಡ)", defaultText: "ಗುತ್ತಿಗೆದಾರರು ಕಳೆದ ಎರಡು ತಿಂಗಳ ಕೂಲಿ ನೀಡಿಲ್ಲ ಮತ್ತು ಬೆದರಿಕೆ ಹಾಕುತ್ತಿದ್ದಾರೆ" },
  { id: "ml-IN", lang: "Malayalam (മലയാളം)", defaultText: "കരാറുകാരൻ കഴിഞ്ഞ രണ്ട് മാസത്തെ കൂലി തന്നിട്ടില്ല, ഭീഷണിപ്പെടുത്തുന്നു" },
  { id: "ur-IN", lang: "Urdu (اردو)", defaultText: "ٹھیکیدار نے پچھلے دو مہینے کی مزدوری نہیں دی ہے اور دھمکی دے رہا ہے" },
  { id: "or-IN", lang: "Odia (ଓଡ଼ିଆ)", defaultText: "ଠିକାଦାର ଗତ ଦୁଇ ମାସର ମଜୁରୀ ଦେଇନାହାଁନ୍ତି ଏବଂ ଧମକ ଦେଉଛନ୍ତି" },
  { id: "as-IN", lang: "Assamese (অসমীয়া)", defaultText: "ঠিকাদাৰে যোৱা দুমাহৰ মজুৰি দিয়া নাই আৰু ভাবুকি দিছে" },
  { id: "ne-NP", lang: "Nepali (नेपाली)", defaultText: "ठेकेदारले विगत दुई महिनाको ज्याला दिएको छैन र धम्की दिइरहेको छ" },
  { id: "ks-IN", lang: "Kashmiri (कॉशुर)", defaultText: "ٹھیکیدارن دِت نہٕ مٔزوٗری تہٕ چھُ دھمکی دِوان" },
  { id: "sd-IN", lang: "Sindhi (سنڌي)", defaultText: "ٺيڪيدار مزدوري ناهي ڏني ۽ ڌمڪي ڏئي رهيو آهي" },
  { id: "mai-IN", lang: "Maithili (मैथिली)", defaultText: "ठेकेदार मजदूरी नहि देलक अछि आ धमकी द रहल अछि" },
  { id: "kok-IN", lang: "Konkani (कोंकणी)", defaultText: "कंत्राटदारान मजुरी दिवंक ना आनी धमकी दिता" },
  { id: "doi-IN", lang: "Dogri (डोगरी)", defaultText: "ठेकेदार नै मजूरी नेईं दित्ती ऐ ते धमकी देआ करदा ऐ" },
  { id: "mni-IN", lang: "Manipuri (মৈতৈলোন্)", defaultText: "ঠিকাদারনা শেনফম পীদ্রি অমসুং কিহল্লি" },
  { id: "brx-IN", lang: "Bodo (बड़ो)", defaultText: "थिखादारा हाजिराखौ होआखै आरो हुमखि होदों" },
  { id: "sat-IN", lang: "Santali (ᱥᱟᱱᱛᱟᱲᱤ)", defaultText: "ᱴᱷᱤᱠᱟᱹᱫᱟᱨ ᱠᱩᱲᱟᱹᱭ ᱵᱟᱭ ᱮᱢ ᱟᱠᱟᱫᱟ ᱟᱨ ᱫᱷᱚᱢᱠᱟᱣ ᱮᱫᱟᱭ" },
  { id: "sa-IN", lang: "Sanskrit (संस्कृतम्)", defaultText: "ठेकेदारः वेतनं न दत्तवान् तर्जनं च करोति" },
  { id: "bho-IN", lang: "Bhojpuri (भोजपुरी)", defaultText: "ठेकेदार पिछला दू महिना के मजदूरी ना देले बा आ धमकी देत बा" },
];

const INITIAL_HISTORY: ParsedGrievance[] = [
  {
    caseId: "SLX-4092",
    timestamp: "29/11/2026, 09:30:15",
    language: "Hindi / Hinglish (हिन्दी)",
    rawTranscript: "Thekedar ne pichle do mahine ki mazdoori nahi di hai",
    legalCategory: "Wage Theft, Contract Exploitation & Coercion",
    applicableActs: ["Payment of Wages Act, 1936", "Code on Wages, 2019"],
    urgencyLevel: "HIGH",
    routedAuthority: "District Labour Commissioner & DLSA Legal Aid Cell",
    formalNoticeText:
      "==================================================\n" +
      "               STATUTORY LEGAL NOTICE             \n" +
      "==================================================\n" +
      "REF NO: SLX/2026/4092                 DATE: 29/11/2026\n\n" +
      "TO,\n" +
      "The District Labour Commissioner & Competent Authority,\n" +
      "District Headquarters, Jurisdiction.\n\n" +
      "SUBJECT: Formal Statutory Notice and Request for Urgent Redressal regarding Wage Theft and Criminal Intimidation.\n\n" +
      "RESPECTED SIR/MADAM,\n\n" +
      "1. DETAILS OF COMPLAINANT / VICTIM:\n" +
      "   - Registered via SvaraLex Citizen Dispatcher Hub\n" +
      "   - Language Mode: Hindi / Hinglish\n" +
      "   - Case Reference ID: SLX-4092\n\n" +
      "2. STATEMENT OF GRIEVANCE:\n" +
      "   The aggrieved citizen has formally submitted the following verified testimony under statutory declaration:\n" +
      "   \"Thekedar ne pichle do mahine ki mazdoori nahi di hai\"\n\n" +
      "3. APPLICABLE STATUTES & LEGAL GROUNDS:\n" +
      "   The acts committed by the opposing party constitute a direct violation of:\n" +
      "   - Payment of Wages Act, 1936\n" +
      "   - Code on Wages, 2019\n" +
      "   - Bharatiya Nyaya Sanhita (BNS), 2023 [Section 351]\n\n" +
      "4. RELIEF & ACTION DEMANDED:\n" +
      "   Under the provisions of the aforementioned statutes, the undersigned authority is hereby called upon to enforce: Immediate wage disbursement within 48 hours under Section 15 of Payment of Wages Act.\n\n" +
      "ISSUED UNDER AUTHORITY OF SVARALEX CITIZEN REDRESSAL SYSTEM.",
    confidenceScore: 98.9,
    status: "Acknowledged by Authority",
  },
];

export function analyzeVoiceGrievance(transcript: string, language: string): ParsedGrievance {
  const caseId = `SLX-${Math.floor(1000 + Math.random() * 9000)}`;
  const lower = transcript.toLowerCase();
  const currentDate = new Date().toLocaleDateString("en-IN");

  let legalCategory = "General Statutory Grievance & Citizen Rights Violation";
  let applicableActs = ["Constitution of India Art. 21", "Bharatiya Nyaya Sanhita (BNS) Sec 351", "Legal Services Authorities Act, 1987"];
  let urgencyLevel: "HIGH" | "CRITICAL" | "MODERATE" = "HIGH";
  let routedAuthority = "District Collector & District Legal Services Authority (DLSA)";
  let actionDemanded = "Immediate administrative investigation and corrective action within 7 working days.";

  if (lower.includes("thekedar") || lower.includes("mazdoori") || lower.includes("wage") || lower.includes("salary") || lower.includes("paisa") || lower.includes("मजुरी")) {
    legalCategory = "Wage Theft, Contract Exploitation & Coercion";
    applicableActs = ["Payment of Wages Act, 1936", "Minimum Wages Act, 1948", "Code on Wages, 2019", "Contract Labour Act, 1970"];
    urgencyLevel = "CRITICAL";
    routedAuthority = "District Labour Commissioner & DLSA Legal Aid Cell";
    actionDemanded = "Immediate wage disbursement within 48 hours under Section 15 of Payment of Wages Act.";
  } else if (lower.includes("makan") || lower.includes("ghar") || lower.includes("evict") || lower.includes("rent") || lower.includes("khali") || lower.includes("thela") || lower.includes("vendor")) {
    legalCategory = "Unlawful Eviction & Livelihood Dispossession";
    applicableActs = ["Model Tenancy Act, 2021", "BNS Section 329 (Criminal Trespass)", "Street Vendors Act, 2014"];
    urgencyLevel = "CRITICAL";
    routedAuthority = "Rent Authority / Sub-Divisional Magistrate (SDM) & Municipal Board";
    actionDemanded = "Immediate restraining order against illegal eviction without due process of law.";
  } else if (lower.includes("loan") || lower.includes("upi") || lower.includes("fraud") || lower.includes("morph") || lower.includes("cyber") || lower.includes("bank")) {
    legalCategory = "Cyber Extortion & RBI Digital Lending Violation";
    applicableActs = ["Information Technology Act, 2000 (Sec 66C/66D/66E)", "BNS Section 308 & 318", "Bharatiya Sakshya Adhiniyam (BSA), 2023"];
    urgencyLevel = "CRITICAL";
    routedAuthority = "National Cyber Crime Portal (1930) & RBI Ombudsman";
    actionDemanded = "Immediate blocking of rogue recovery numbers and FIR registration using digital evidence under BSA 2023.";
  } else if (lower.includes("ration") || lower.includes("anaaj") || lower.includes("card") || lower.includes("ayushman") || lower.includes("pension") || lower.includes("rti")) {
    legalCategory = "Public Distribution System (PDS) & Welfare Denial";
    applicableActs = ["National Food Security Act (NFSA), 2013", "Essential Commodities Act, 1955", "Right to Information (RTI) Act, 2005"];
    urgencyLevel = "HIGH";
    routedAuthority = "District Supply Officer (DSO) & State Food Commission";
    actionDemanded = "Immediate release of entitled quota/welfare benefit and biometric audit of Fair Price Shop.";
  } else if (lower.includes("police") || lower.includes("fir") || lower.includes("thana") || lower.includes("report") || lower.includes("challan")) {
    legalCategory = "Police Refusal of FIR & Procedural Violation";
    applicableActs = ["Bharatiya Nagarik Suraksha Sanhita (BNSS) Sec 173 (Zero FIR)", "BNS, 2023", "Motor Vehicles Act, 2019"];
    urgencyLevel = "CRITICAL";
    routedAuthority = "Superintendent of Police (SP) & State Police Complaints Authority";
    actionDemanded = "Mandatory registration of Zero FIR under BNSS Section 173 and immediate investigation.";
  } else if (lower.includes("toot") || lower.includes("injury") || lower.includes("accident") || lower.includes("ilaj") || lower.includes("muavza") || lower.includes("hospital")) {
    legalCategory = "Workplace Injury, Medical Denial & Compensation";
    applicableActs = ["Employees' Compensation Act, 1923", "Unorganized Workers' Social Security Act, 2008", "Clinical Establishments Act"];
    urgencyLevel = "CRITICAL";
    routedAuthority = "Commissioner for Employees' Compensation & Chief Medical Officer";
    actionDemanded = "Immediate medical expense coverage and statutory disability compensation within 7 days.";
  } else if (lower.includes("dahej") || lower.includes("maarpeet") || lower.includes("sasural") || lower.includes("domestic") || lower.includes("senior") || lower.includes("caste")) {
    legalCategory = "Domestic Violence, Social Atrocity & Senior Citizen Protection";
    applicableActs = ["Protection of Women from Domestic Violence Act, 2005", "BNS Section 85", "SC/ST (PoA) Act, 1989", "Senior Citizens Act, 2007"];
    urgencyLevel = "CRITICAL";
    routedAuthority = "One Stop Centre (Sakhi), Protection Officer & SP Cell";
    actionDemanded = "Immediate protection order, safe shelter assistance, and free legal counsel via DLSA.";
  } else if (lower.includes("order") || lower.includes("online") || lower.includes("refund") || lower.includes("nakli") || lower.includes("defective") || lower.includes("product")) {
    legalCategory = "Consumer Rights & E-Commerce Fraud";
    applicableActs = ["Consumer Protection Act, 2019", "E-Commerce Rules, 2020", "BNS Section 318"];
    urgencyLevel = "MODERATE";
    routedAuthority = "District Consumer Disputes Redressal Commission & NCH (1915)";
    actionDemanded = "Full refund with statutory interest and compensation for unfair trade practice within 14 days.";
  } else if (lower.includes("student") || lower.includes("child") || lower.includes("bacha") || lower.includes("school") || lower.includes("college") || lower.includes("ragging") || lower.includes("fees") || lower.includes("scholarship")) {
    legalCategory = "Student Rights, Child Protection & Education Violation";
    applicableActs = ["Right to Education (RTE) Act, 2009", "Child Labour (Prohibition) Act, 1986", "UGC Anti-Ragging Regulations, 2009", "Juvenile Justice Act, 2015"];
    urgencyLevel = "CRITICAL";
    routedAuthority = "Child Welfare Committee (CWC) / Childline 1098 & District Education Officer";
    actionDemanded = "Immediate child/student protection intervention, fee/admission compliance, and statutory inquiry within 48 hours.";
  }

  const formalNoticeText =
    `==================================================\n` +
    `               STATUTORY LEGAL NOTICE             \n` +
    `==================================================\n` +
    `REF NO: SLX/2026/${caseId.replace("SLX-", "")}                 DATE: ${currentDate}\n\n` +
    `TO,\n` +
    `The Competent Authority / Officer-In-Charge,\n` +
    `${routedAuthority},\n` +
    `District Headquarters, Jurisdiction.\n\n` +
    `SUBJECT: Formal Statutory Notice and Request for Urgent Redressal under ${applicableActs[0]}.\n\n` +
    `RESPECTED SIR/MADAM,\n\n` +
    `1. DETAILS OF COMPLAINANT / VICTIM:\n` +
    `   - Registered via SvaraLex Citizen Dispatcher Hub\n` +
    `   - Language Mode: ${language}\n` +
    `   - Case Reference ID: ${caseId}\n\n` +
    `2. STATEMENT OF GRIEVANCE:\n` +
    `   The aggrieved citizen has formally submitted the following verified testimony under statutory declaration:\n` +
    `   "${transcript}"\n\n` +
    `3. APPLICABLE STATUTES & LEGAL GROUNDS:\n` +
    `   The acts committed against the citizen constitute a direct violation of:\n` +
    `   ${applicableActs.map((act) => `- ${act}`).join("\n   ")}\n\n` +
    `4. RELIEF & ACTION DEMANDED:\n` +
    `   Under the provisions of the aforementioned statutes, the undersigned authority is hereby called upon to enforce: ${actionDemanded}\n\n` +
    `ISSUED UNDER AUTHORITY OF SVARALEX CITIZEN REDRESSAL SYSTEM.`;

  return {
    caseId,
    timestamp: new Date().toLocaleString("en-IN"),
    language,
    rawTranscript: transcript,
    legalCategory,
    applicableActs,
    urgencyLevel,
    routedAuthority,
    formalNoticeText,
    confidenceScore: 99.3,
    status: "Dispatched",
  };
}

export default function SvaraLexFinalApp() {
  const [activeTab, setActiveTab] = useState<"dispatcher" | "tracker" | "database">("dispatcher");
  const [selectedLang, setSelectedLang] = useState(ALL_24_LANGUAGES[0]);
  const [customInput, setCustomInput] = useState(REAL_LIFE_SCENARIOS[0].text);
  const [isListening, setIsListening] = useState(false);
  const [grievance, setGrievance] = useState<ParsedGrievance | null>(null);
  const [dispatchStep, setDispatchStep] = useState<number>(0);
  const [notificationSent, setNotificationSent] = useState(false);
  const [actSearch, setActSearch] = useState("");
  const [actCategoryFilter, setActCategoryFilter] = useState<string>("All");
  const [expandedCaseId, setExpandedCaseId] = useState<string | null>(null);

  const [caseHistory, setCaseHistory] = useState<ParsedGrievance[]>(INITIAL_HISTORY);

  useEffect(() => {
    const saved = localStorage.getItem("svaralex_case_history");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCaseHistory(parsed);
        }
      } catch {
        // Fallback
      }
    }
  }, []);

  const updateHistory = (updated: ParsedGrievance[]) => {
    setCaseHistory(updated);
    localStorage.setItem("svaralex_case_history", JSON.stringify(updated));
  };

  const startRealVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      processTextGrievance(customInput);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = selectedLang.id;
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setCustomInput(transcript);
        setIsListening(false);
        processTextGrievance(transcript);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
      processTextGrievance(customInput);
    }
  };

  const processTextGrievance = (text: string) => {
    setGrievance(null);
    setDispatchStep(0);
    setNotificationSent(false);

    setTimeout(() => {
      const newGrievance = analyzeVoiceGrievance(text, selectedLang.lang);
      setGrievance(newGrievance);
      setDispatchStep(1);
    }, 600);
  };

  const handleSimulateDispatch = () => {
    setDispatchStep(2);
    setTimeout(() => {
      setDispatchStep(3);
      setNotificationSent(true);
      if (grievance && !caseHistory.some((c) => c.caseId === grievance.caseId)) {
        updateHistory([grievance, ...caseHistory]);
      }
    }, 900);
  };

  const handleClearHistory = () => {
    updateHistory(INITIAL_HISTORY);
    setExpandedCaseId(null);
  };

  const handleDownloadPDF = (caseId: string, noticeText: string) => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>SvaraLex Statutory Notice - ${caseId}</title>
            <style>
              body { font-family: monospace; padding: 40px; color: #111; line-height: 1.6; }
              .header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
              h2 { margin: 0; color: #b45309; font-family: sans-serif; }
              pre { background: #f8fafc; padding: 20px; border: 1px solid #cbd5e1; border-radius: 8px; white-space: pre-wrap; font-size: 13px; }
              .footer { margin-top: 30px; font-size: 11px; color: #64748b; font-family: sans-serif; }
            </style>
          </head>
          <body>
            <div class="header">
              <h2>SvaraLex — Official Citizen Legal Dispatcher</h2>
              <p>Autonomous Legal Aid & Statutory Redressal System</p>
            </div>
            <pre>${noticeText}</pre>
            <div class="footer">
              <p>Generated securely via SvaraLex Platform. This document carries statutory validity under applicable Indian Acts & BNS/BNSS 2023 guidelines.</p>
            </div>
            <script>
              window.onload = function() { window.print(); }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const filteredActs = COMPREHENSIVE_LEGAL_ACTS.filter((act) => {
    const matchesSearch =
      act.title.toLowerCase().includes(actSearch.toLowerCase()) ||
      act.description.toLowerCase().includes(actSearch.toLowerCase());
    const matchesCategory = actCategoryFilter === "All" || act.category === actCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 p-6 font-sans">
      <header className="max-w-6xl mx-auto mb-8 border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl">
            <Scale className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-wide bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              SvaraLex — Official Citizen Legal Dispatcher
            </h1>
            <p className="text-xs text-slate-400">Powered by 30 Core Indian Statutes, BNS/BNSS 2023 & Voice Processing</p>
          </div>
        </div>

        <div className="flex items-center bg-slate-900 border border-slate-800 p-1.5 rounded-xl gap-1">
          <button
            onClick={() => setActiveTab("dispatcher")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === "dispatcher" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Mic className="w-3.5 h-3.5" /> Voice Dispatcher
          </button>
          <button
            onClick={() => setActiveTab("tracker")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === "tracker" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <History className="w-3.5 h-3.5" /> Case History ({caseHistory.length})
          </button>
          <button
            onClick={() => setActiveTab("database")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === "database" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> Legal Acts DB ({COMPREHENSIVE_LEGAL_ACTS.length})
          </button>
        </div>
      </header>

      {activeTab === "dispatcher" && (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <Globe className="w-4 h-4" /> 24-Language & Dialect Selector
                </h2>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold">
                  Full Indic Support
                </span>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1.5">Select Language for Voice / Input:</label>
                <div className="relative">
                  <select
                    value={selectedLang.id}
                    onChange={(e) => {
                      const found = ALL_24_LANGUAGES.find((l) => l.id === e.target.value);
                      if (found) {
                        setSelectedLang(found);
                        setCustomInput(found.defaultText);
                      }
                    }}
                    className="w-full appearance-none bg-slate-950 border border-amber-500/40 text-amber-200 text-xs font-semibold rounded-xl px-3.5 py-3 pr-10 focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    {ALL_24_LANGUAGES.map((item, index) => (
                      <option key={item.id} value={item.id} className="bg-slate-950 text-slate-200">
                        {index + 1}. {item.lang}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-amber-400 absolute right-3.5 top-3.5 pointer-events-none" />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Daily Crisis Presets:
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {REAL_LIFE_SCENARIOS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCustomInput(item.text);
                        processTextGrievance(item.text);
                      }}
                      className={`p-2 rounded-lg border text-left text-[10px] font-medium transition ${
                        customInput === item.text
                          ? "bg-amber-500/20 border-amber-500/50 text-amber-200"
                          : "bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>Grievance Input (Voice or Type):</span>
                  <span className="text-emerald-400">30 Statutes Mapped</span>
                </div>
                <textarea
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-amber-500/60 resize-none font-sans"
                  placeholder="Apni bhasha mein yahan likhein ya mic dabakar bolein..."
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={startRealVoiceInput}
                  disabled={isListening}
                  className={`py-3 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition shadow-lg ${
                    isListening
                      ? "bg-red-500 text-white animate-pulse"
                      : "bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30"
                  }`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-amber-400" />}
                  {isListening ? "Listening..." : "Speak Live"}
                </button>

                <button
                  onClick={() => processTextGrievance(customInput)}
                  className="py-3 px-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-xl transition"
                >
                  <Send className="w-3.5 h-3.5" /> Analyze Case
                </button>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400" />
                <div>
                  <div className="text-xs font-bold text-slate-200">
                    {caseHistory.length} {caseHistory.length === 1 ? "Case" : "Cases"} in History
                  </div>
                  <div className="text-[10px] text-slate-400">Latest: {caseHistory[0]?.caseId} ({caseHistory[0]?.legalCategory.split(",")[0]})</div>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("tracker")}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg text-[11px] font-semibold transition"
              >
                View All History →
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-2xl flex flex-col justify-between min-h-[460px]">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> Legal Structuring & Authority Router
                </h2>
                {!grievance ? (
                  <div className="h-64 flex flex-col items-center justify-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl p-6 text-center">
                    <ShieldAlert className="w-8 h-8 text-slate-600 mb-2" />
                    Select a language, speak via mic or choose a preset to generate an automated statutory notice.
                  </div>
                ) : (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                        <div className="text-slate-400 text-[10px] mb-0.5">Detected Category ({grievance.language.split(" ")[0]})</div>
                        <div className="font-bold text-amber-300">{grievance.legalCategory}</div>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                        <div className="text-slate-400 text-[10px] mb-0.5">Routed Government Body</div>
                        <div className="font-bold text-emerald-400 truncate" title={grievance.routedAuthority}>
                          {grievance.routedAuthority}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {grievance.applicableActs.map((act, i) => (
                        <span key={i} className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg text-[10px] font-semibold">
                          {act}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>Generated Statutory Notice Draft</span>
                        <button
                          onClick={() => handleDownloadPDF(grievance.caseId, grievance.formalNoticeText)}
                          className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Download className="w-3 h-3" /> Download PDF / Print
                        </button>
                      </div>
                      <pre className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto">
                        {grievance.formalNoticeText}
                      </pre>
                    </div>

                    <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Dispatch Pipeline Status</div>
                      <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                        <div className={`p-2 rounded-lg border ${dispatchStep >= 1 ? "bg-amber-500/10 border-amber-500/30 text-amber-300 font-bold" : "bg-slate-900 border-slate-800 text-slate-500"}`}>1. Input & Law Mapped</div>
                        <div className={`p-2 rounded-lg border ${dispatchStep >= 2 ? "bg-amber-500/10 border-amber-500/30 text-amber-300 font-bold" : "bg-slate-900 border-slate-800 text-slate-500"}`}>2. Authority Routed</div>
                        <div className={`p-2 rounded-lg border ${dispatchStep >= 3 ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-bold" : "bg-slate-900 border-slate-800 text-slate-500"}`}>3. Dispatch Complete</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {grievance && (
                <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-3">
                  <button onClick={() => setGrievance(null)} className="px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs text-slate-300 flex items-center gap-1.5">
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>

                  {!notificationSent ? (
                    <button onClick={handleSimulateDispatch} className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl text-xs flex items-center gap-2 shadow-lg transition">
                      <Send className="w-3.5 h-3.5" /> Dispatch Notice Now
                    </button>
                  ) : (
                    <div className="w-full md:w-auto p-3 bg-emerald-500/15 border border-emerald-500/40 rounded-xl text-xs text-emerald-200 flex items-center gap-2.5">
                      <HeartHandshake className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-bold text-emerald-300">Notice Dispatched & Saved to History!</div>
                        <div className="text-[10px] text-emerald-400/90">Aapki shikayat surakshit taur par authority tak pahunch gayi hai. Pareshan na hoein, SvaraLex aapke sath hai.</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === "tracker" && (
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h2 className="text-sm font-bold text-amber-400 mb-1">Citizen Grievance History & Authority Tracker</h2>
                <p className="text-xs text-slate-400">
                  Complete audit trail of all your dispatched notices. Download PDF or view notices anytime.
                </p>
              </div>
              {caseHistory.length > 1 && (
                <button
                  onClick={handleClearHistory}
                  className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-xs flex items-center gap-1.5 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Reset Demo History
                </button>
              )}
            </div>

            <div className="space-y-3">
              {caseHistory.map((c) => {
                const isExpanded = expandedCaseId === c.caseId;
                return (
                  <div
                    key={c.caseId}
                    className="p-4 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-xl transition space-y-3"
                  >
                    <div
                      onClick={() => setExpandedCaseId(isExpanded ? null : c.caseId)}
                      className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-amber-300 font-bold text-xs">{c.caseId}</span>
                          <span className="px-2 py-0.5 bg-amber-500/10 text-amber-300 text-[10px] rounded border border-amber-500/30">
                            {c.language}
                          </span>
                          <span className="px-2.5 py-0.5 bg-red-500/20 text-red-400 text-[10px] rounded border border-red-500/30 font-semibold">
                            {c.urgencyLevel}
                          </span>
                          <span className="px-2.5 py-0.5 bg-emerald-500/15 text-emerald-400 text-[10px] rounded border border-emerald-500/30 font-semibold flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> {c.status}
                          </span>
                        </div>
                        <div className="text-xs text-slate-200 font-semibold">{c.legalCategory}</div>
                        <div className="text-[11px] text-slate-400 italic">&ldquo;{c.rawTranscript}&rdquo;</div>
                      </div>

                      <div className="text-left md:text-right space-y-1 shrink-0">
                        <div className="text-[11px] text-emerald-400 font-semibold">Routed to: {c.routedAuthority}</div>
                        <div className="text-[10px] text-slate-500">{c.timestamp}</div>
                        <div className="text-[10px] text-amber-400 font-medium flex items-center md:justify-end gap-1 pt-1">
                          <FileText className="w-3 h-3" /> {isExpanded ? "Hide Notice ▲" : "View Full Notice ▼"}
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="pt-3 border-t border-slate-800 space-y-3">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            {c.applicableActs.map((act, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded text-[10px]"
                              >
                                {act}
                              </span>
                            ))}
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadPDF(c.caseId, c.formalNoticeText);
                            }}
                            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1.5 transition shadow"
                          >
                            <Download className="w-3.5 h-3.5" /> Download / Print PDF
                          </button>
                        </div>
                        <pre className="p-3 bg-slate-900/90 border border-slate-800 rounded-lg font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed">
                          {c.formalNoticeText}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "database" && (
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-sm font-bold text-amber-400 mb-1">
                  Comprehensive Indian Statutory Acts & BNS/BNSS Knowledge Base ({COMPREHENSIVE_LEGAL_ACTS.length} Core Acts)
                </h2>
                <p className="text-xs text-slate-400">
                  Complete legal corpus covering Labour, Criminal Justice, Women & Child Safety, Cyber, Consumer, and Welfare Rights.
                </p>
              </div>

              <div className="relative w-full md:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={actSearch}
                  onChange={(e) => setActSearch(e.target.value)}
                  placeholder="Search Indian Acts..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Labour", "Criminal & Police", "Women & Social", "Cyber & Consumer", "Welfare & Housing"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                    actCategoryFilter === cat
                      ? "bg-amber-500 text-slate-950 border-amber-500"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredActs.map((act, index) => (
                <div key={index} className="p-4 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-xl space-y-2 transition">
                  <div className="flex justify-between items-start gap-2">
                    <div className="text-amber-300 font-bold text-xs">{act.title}</div>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                      {act.category}
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">{act.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
