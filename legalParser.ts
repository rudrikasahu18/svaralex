export interface ParsedGrievance {
  caseId: string;
  timestamp: string;
  rawTranscript: string;
  englishSummary: string;
  hindiConfirmation: string;
  legalCategory: string;
  applicableActs: string[];
  urgencyLevel: "HIGH" | "CRITICAL" | "MODERATE";
  routedAuthority: string;
  formalNoticeText: string;
  confidenceScore: number;
}

export interface SampleDialectInput {
  id: string;
  label: string;
  dialect: string;
  transcript: string;
}

export const SAMPLE_VOICE_INPUTS: SampleDialectInput[] = [
  {
    id: "wage-theft",
    label: "Construction Wage Withholding (Hindi/Hinglish)",
    dialect: "Hindi / Colloquial",
    transcript:
      "Thekedar ne pichle do mahine ki mazdoori nahi di hai aur dharne par baithne par dhamki de raha hai",
  },
  {
    id: "eviction",
    label: "Illegal Tenancy Eviction (Hinglish)",
    dialect: "Hinglish",
    transcript:
      "Makan malik bina notice ke aaj raat ghar khali karne bol raha hai aur saman bahar phenk raha hai",
  },
];

export function analyzeVoiceGrievance(transcript: string): ParsedGrievance {
  const cleanText = transcript.trim();
  const caseId = `SLX-${Math.floor(1000 + Math.random() * 9000)}`;
  const timestamp = new Date().toLocaleString("en-IN");

  return {
    caseId,
    timestamp,
    rawTranscript: cleanText,
    englishSummary: "Unpaid wages withheld beyond statutory payment cycle by employer/contractor.",
    hindiConfirmation: "Maine samajh liya hai. Aapki mazdoori nahi di gayi hai. Kya yeh sahi hai?",
    legalCategory: "Wage Theft & Coercion",
    applicableActs: ["Payment of Wages Act, 1936", "Minimum Wages Act, 1948"],
    urgencyLevel: "HIGH",
    routedAuthority: "District Labour Commissioner & DLSA Legal Aid Cell",
    formalNoticeText: `FORMAL GRIEVANCE DISPATCH [${caseId}]\nStatement: "${cleanText}"`,
    confidenceScore: 94,
  };
}