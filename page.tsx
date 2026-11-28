"use client";

import React, { useState } from "react";
import { Mic, Scale, ShieldAlert, CheckCircle2, Send, RotateCcw } from "lucide-react";
import { SAMPLE_VOICE_INPUTS, ParsedGrievance, analyzeVoiceGrievance } from "@/lib/legalParser";

export default function SvaraLexHome() {
  const [grievance, setGrievance] = useState<ParsedGrievance | null>(null);
  const [dispatched, setDispatched] = useState<boolean>(false);

  const handleSelect = (transcript: string) => {
    setGrievance(analyzeVoiceGrievance(transcript));
    setDispatched(false);
  };

  return (
    <main className="min-h-screen bg-[#090d16] text-slate-100 p-6">
      <header className="max-w-4xl mx-auto mb-8 border-b border-slate-800 pb-4 flex items-center gap-3">
        <Scale className="w-6 h-6 text-amber-400" />
        <h1 className="text-xl font-bold">SvaraLex - Voice-First Legal Dispatcher</h1>
      </header>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h2 className="text-sm font-semibold text-amber-400 mb-3">Test Vernacular Inputs</h2>
          <div className="space-y-3">
            {SAMPLE_VOICE_INPUTS.map((s) => (
              <button key={s.id} onClick={() => handleSelect(s.transcript)} className="w-full text-left p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs">
                <div className="font-bold text-amber-300">{s.label}</div>
                <div className="text-slate-300 italic mt-1">&ldquo;{s.transcript}&rdquo;</div>
              </button>
            ))}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-amber-400 mb-3">AI Legal Structuring</h2>
            {!grievance ? (
              <p className="text-xs text-slate-500">Select a sample input on the left.</p>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <span className="text-amber-300 font-semibold">{grievance.legalCategory}</span>
                </div>
                <pre className="p-3 bg-slate-950 border border-slate-800 rounded-lg font-mono text-[10px] text-slate-300">{grievance.formalNoticeText}</pre>
              </div>
            )}
          </div>
          {grievance && (
            <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
              <button onClick={() => setGrievance(null)} className="px-3 py-1.5 bg-slate-800 rounded text-xs">Reset</button>
              {!dispatched ? (
                <button onClick={() => setDispatched(true)} className="px-4 py-1.5 bg-emerald-500 text-slate-950 font-bold rounded text-xs">Confirm &amp; Dispatch</button>
              ) : (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Dispatched</span>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}