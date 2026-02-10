
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Search, 
  ShieldAlert, 
  Trophy, 
  Hammer, 
  ChevronRight, 
  Lock, 
  PlayCircle, 
  RefreshCcw,
  CheckCircle2
} from 'lucide-react';
import { questions, personaProfiles } from './data/quizData';
import { PersonaType, PersonaProfile } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<'START' | 'QUIZ' | 'CALCULATING' | 'RESULT'>('START');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonaType[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [adLoading, setAdLoading] = useState(false);

  const dominantPersona = useMemo(() => {
    if (answers.length === 0) return null;
    const counts = answers.reduce((acc, type) => {
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(counts).reduce((a, b) => a[1] > b[1] ? a : b)[0] as PersonaType;
  }, [answers]);

  const profile = useMemo(() => {
    return dominantPersona ? personaProfiles[dominantPersona] : null;
  }, [dominantPersona]);

  const handleStart = () => setStep('QUIZ');

  const handleAnswer = (type: PersonaType) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('CALCULATING');
      setTimeout(() => setStep('RESULT'), 2500);
    }
  };

  const handleWatchAd = () => {
    setAdLoading(true);
    // MONETAG REWARDED AD SCRIPT SHOULD BE TRIGGERED HERE
    // Example: showRewardAd().then(() => setIsUnlocked(true));
    setTimeout(() => {
      setAdLoading(false);
      setIsUnlocked(true);
    }, 3000);
  };

  const reset = () => {
    setStep('START');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setIsUnlocked(false);
  };

  const getPersonaIcon = (type: PersonaType) => {
    switch (type) {
      case 'AGRESSIVE': return <Zap className="w-12 h-12" />;
      case 'BUILDER': return <Hammer className="w-12 h-12" />;
      case 'EXPLORER': return <Search className="w-12 h-12" />;
      case 'SURVIVOR': return <ShieldAlert className="w-12 h-12" />;
      case 'COMPETITIVE': return <Trophy className="w-12 h-12" />;
    }
  };

  return (
    <div className="min-h-screen p-4 flex flex-col items-center justify-center max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        
        {/* START SCREEN */}
        {step === 'START' && (
          <motion.div 
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-neon bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500 uppercase">
                Persona <br/> Analyzer
              </h1>
              <p className="text-slate-400 text-sm md:text-lg font-medium max-w-sm mx-auto">
                Stop guessing. Let AI analyze your tactical footprint and reveal your true gaming archetype.
              </p>
            </div>
            
            <button 
              onClick={handleStart}
              className="group relative px-8 py-4 bg-cyan-600 hover:bg-cyan-500 transition-all rounded-full font-bold text-white shadow-lg flex items-center gap-2 mx-auto"
            >
              INITIALIZE SCAN
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="pt-8 flex justify-center gap-6 opacity-40">
              <Zap className="w-6 h-6" />
              <Search className="w-6 h-6" />
              <ShieldAlert className="w-6 h-6" />
              <Trophy className="w-6 h-6" />
            </div>
          </motion.div>
        )}

        {/* QUIZ SCREEN */}
        {step === 'QUIZ' && (
          <motion.div 
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full space-y-6"
          >
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-cyan-500" 
                animate={{ width: `${(currentQuestionIndex / questions.length) * 100}%` }}
              />
            </div>
            
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
                System Query {currentQuestionIndex + 1}/{questions.length}
              </span>
              <h2 className="text-xl md:text-2xl font-semibold leading-tight">
                {questions[currentQuestionIndex].text}
              </h2>
            </div>

            <div className="grid gap-3">
              {questions[currentQuestionIndex].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt.type)}
                  className="w-full p-4 text-left rounded-xl border border-slate-800 bg-slate-900/50 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all text-sm md:text-base font-medium flex items-center justify-between group"
                >
                  {opt.text}
                  <div className="w-2 h-2 rounded-full bg-slate-700 group-hover:bg-cyan-500 transition-colors" />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* CALCULATING SCREEN */}
        {step === 'CALCULATING' && (
          <motion.div 
            key="calc"
            className="text-center space-y-6 relative"
          >
            <div className="relative w-32 h-32 mx-auto border-4 border-slate-800 rounded-full flex items-center justify-center scanner overflow-hidden">
               <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-t-4 border-cyan-400 rounded-full opacity-50"
               />
               <Zap className="w-10 h-10 text-cyan-400 animate-pulse" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight">ANALYZING SYNAPSES</h2>
              <p className="text-slate-500 text-xs font-mono">ENCRYPTING PLAYER DATA... [98%]</p>
            </div>
          </motion.div>
        )}

        {/* RESULT SCREEN */}
        {step === 'RESULT' && profile && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full space-y-6 pb-20"
          >
            <div className="text-center space-y-4">
              <div 
                className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: `${profile.color}22`, border: `2px solid ${profile.color}` }}
              >
                {getPersonaIcon(dominantPersona!)}
              </div>
              <p className="text-cyan-400 text-xs font-bold tracking-[0.3em] uppercase">Archetype Identified</p>
              <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tighter" style={{ color: profile.color }}>
                {profile.name}
              </h1>
              <p className="text-slate-400 font-medium italic">"{profile.tagline}"</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <h3 className="text-[10px] font-bold text-cyan-500 mb-2 uppercase">Core Strengths</h3>
                <ul className="text-xs space-y-1">
                  {profile.strengths.map((s, i) => <li key={i} className="flex items-start gap-1"><CheckCircle2 className="w-3 h-3 text-cyan-500 shrink-0 mt-0.5" /> {s}</li>)}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <h3 className="text-[10px] font-bold text-red-500 mb-2 uppercase">Weak Points</h3>
                <ul className="text-xs space-y-1">
                  {profile.weaknesses.map((w, i) => <li key={i} className="flex items-start gap-1"><div className="w-3 h-3 text-red-500 shrink-0 mt-0.5">•</div> {w}</li>)}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-900/10 border border-cyan-500/30">
              <h3 className="text-[10px] font-bold text-cyan-400 mb-2 uppercase">Optimal Environment</h3>
              <p className="text-sm">{profile.bestPlaystyle}</p>
            </div>

            {/* LOCKED CONTENT GATEWAY */}
            {!isUnlocked ? (
              <div className="p-6 rounded-2xl bg-slate-900 border-2 border-dashed border-slate-700 text-center space-y-4 relative overflow-hidden">
                <div className="space-y-2 relative z-10">
                  <div className="flex justify-center mb-2">
                    <Lock className="w-6 h-6 text-slate-500" />
                  </div>
                  <h3 className="text-lg font-bold">Deep Strategy Report</h3>
                  <p className="text-xs text-slate-500">Unlock your common mistakes and professional improvement tips for this specific persona.</p>
                </div>
                
                <button 
                  onClick={handleWatchAd}
                  disabled={adLoading}
                  className="w-full py-3 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors disabled:opacity-50"
                >
                  {adLoading ? (
                    <RefreshCcw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <PlayCircle className="w-5 h-5" />
                      WATCH AD TO UNLOCK
                    </>
                  )}
                </button>
                <p className="text-[8px] text-slate-600 uppercase">Support the dev by viewing a 30s rewarded ad</p>
              </div>
            ) : (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="space-y-4"
              >
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <h3 className="text-[10px] font-bold text-orange-500 mb-2 uppercase">Critical Mistakes</h3>
                  <ul className="text-xs space-y-2">
                    {profile.commonMistakes.map((m, i) => <li key={i} className="border-l-2 border-orange-900 pl-3 py-1 bg-orange-900/5">{m}</li>)}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <h3 className="text-[10px] font-bold text-green-500 mb-2 uppercase">Evolution Tips</h3>
                  <ul className="text-xs space-y-2">
                    {profile.improvementTips.map((t, i) => <li key={i} className="border-l-2 border-green-900 pl-3 py-1 bg-green-900/5">{t}</li>)}
                  </ul>
                </div>

                <div className="flex justify-center pt-4">
                  <button onClick={reset} className="text-xs text-slate-500 hover:text-white flex items-center gap-2 underline">
                    <RefreshCcw className="w-3 h-3" /> RETAKE ASSESSMENT
                  </button>
                </div>
              </motion.div>
            )}

          </motion.div>
        )}

      </AnimatePresence>

      <footer className="fixed bottom-4 text-center opacity-30 pointer-events-none">
        <p className="text-[8px] font-mono tracking-widest uppercase">AI-Diagnostic Utility v1.0.2 // Secure Connection Active</p>
      </footer>
    </div>
  );
}

export default App;
