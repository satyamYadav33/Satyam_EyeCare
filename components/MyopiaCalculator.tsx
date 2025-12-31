
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, User, AlertCircle, RefreshCcw, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const MyopiaCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(20);
  const [screenTime, setScreenTime] = useState<number>(5);
  const [calculated, setCalculated] = useState(false);
  const [risk, setRisk] = useState<{ score: number; label: string; color: string }>({ score: 0, label: '', color: '' });

  const calculateRisk = () => {
    // Simplified medical-inspired logic
    // Higher screen time at younger age = higher risk
    const score = Math.min(100, Math.round((screenTime / (age * 0.1)) * 5));
    let label = 'Low';
    let color = 'bg-green-500';

    if (score > 70) {
      label = 'Very High';
      color = 'bg-red-600';
    } else if (score > 40) {
      label = 'Moderate';
      color = 'bg-amber-500';
    }

    setRisk({ score, label, color });
    setCalculated(true);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden my-8">
      <div className="blue-gradient p-6 text-white flex items-center space-x-3">
        <AlertCircle className="w-6 h-6" />
        <h3 className="text-xl font-bold">Myopia Risk Calculator</h3>
      </div>
      <div className="p-8">
        <AnimatePresence mode="wait">
          {!calculated ? (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="flex items-center text-slate-700 font-bold">
                    <User className="w-4 h-4 mr-2" /> Your Age
                  </label>
                  <span className="text-blue-600 font-black text-xl">{age} yrs</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="70"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="flex items-center text-slate-700 font-bold">
                    <Monitor className="w-4 h-4 mr-2" /> Daily Screen Time
                  </label>
                  <span className="text-blue-600 font-black text-xl">{screenTime} hrs</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="16"
                  value={screenTime}
                  onChange={(e) => setScreenTime(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <button
                onClick={calculateRisk}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-blue-900 transition-all flex items-center justify-center space-x-2"
              >
                <span>Calculate Risk Score</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="mb-6 relative inline-block">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={364}
                    strokeDashoffset={364 - (364 * risk.score) / 100}
                    className={cn("transition-all duration-1000", risk.color.replace('bg-', 'text-'))}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black">{risk.score}%</span>
                </div>
              </div>
              
              <h4 className="text-2xl font-bold mb-2">Risk Status: <span className={risk.color.replace('bg-', 'text-')}>{risk.label}</span></h4>
              <p className="text-slate-500 mb-8 max-w-xs mx-auto text-sm">
                Based on your daily digital habits, you have a {risk.label.toLowerCase()} risk of progressive myopia.
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setCalculated(false)}
                  className="flex-1 border-2 border-slate-100 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all flex items-center justify-center"
                >
                  <RefreshCcw className="w-4 h-4 mr-2" /> Recalculate
                </button>
                <a
                  href="#/book"
                  className="flex-[2] blue-gradient text-white py-3 rounded-xl font-bold flex items-center justify-center shadow-lg"
                >
                  Book Free Checkup
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MyopiaCalculator;
