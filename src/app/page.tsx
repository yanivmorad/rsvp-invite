'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { INVITATION_CONFIG } from './config';
import { AlertCircle, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';

function LoginForm() {
  const [dashboardToken, setDashboardToken] = useState('');
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();

  // זיהוי שגיאה מה-Middleware - כאן אנחנו עוצרים את הטעינה ומציגים הודעה
  useEffect(() => {
    if (searchParams.get('error') === 'true') {
      setError(true);
      setIsLoading(false);
      // ניקוי הקלט כדי שהמשתמש יבין שמשהו לא עבד
      setDashboardToken('');
    }
  }, [searchParams]);

  const handleTokenSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!dashboardToken.trim()) return;

    setIsLoading(true);
    setError(false);

    // הגדרת העוגייה
    const isSecure = window.location.protocol === 'https:';
    document.cookie = `dashboardToken=${dashboardToken}; path=/; max-age=86400; SameSite=Lax${isSecure ? '; Secure' : ''}`;

    // ניווט לדשבורד - ה-Middleware יבדוק את העוגייה
    router.push('/dashboard');
    
    // בטיחות: אם ה-Middleware מחזיר אותנו, הטעינה תכבה דרך ה-useEffect למעלה
    // אבל ליתר ביטחון נשים Timeout למקרה של תקלה ברשת
    setTimeout(() => setIsLoading(false), 3000);
  };

  return (
    <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in-95 duration-700">
      
      {/* אזור הלוגו - מותאם לצורה ריבועית בתוך מיכל יוקרתי */}
      <div className="text-center mb-10">
        <div className="relative inline-flex items-center justify-center w-32 h-32 bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-amber-100 mb-6 overflow-hidden">
          <Image 
            src="/favicon.ico" 
            alt="Logo" 
            fill
            className="object-cover" // object-cover גורם ללוגו הריבועי למלא את כל המיכל
            priority
          />
        </div>
        <h1 className="text-3xl font-black text-[#1a237e] mb-1 tracking-tight">
          {INVITATION_CONFIG.eventSubject}
        </h1>
        <div className="flex items-center justify-center gap-3 opacity-60">
          <div className="h-[1px] w-8 bg-[#D4AF37]"></div>
          <p className="text-[#D4AF37] text-[10px] font-bold tracking-[0.3em] uppercase">Private Management</p>
          <div className="h-[1px] w-8 bg-[#D4AF37]"></div>
        </div>
      </div>

      {/* כרטיס הכניסה הבהיר */}
      <div className={`bg-white/90 backdrop-blur-3xl rounded-[2.5rem] p-10 shadow-[0_40px_100px_rgba(0,0,0,0.04)] border transition-all duration-500 ${error ? 'border-red-400 bg-red-50/10' : 'border-white'}`}>
        
        <div className="mb-8 text-center">
          <h2 className="text-xl font-bold text-[#1a237e]">אימות גישה</h2>
          <p className="text-slate-400 text-sm mt-1">נדרש טוקן מורשה לכניסה</p>
        </div>

        {/* הודעת שגיאה בולטת - מופיעה רק כשהקוד שגוי */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-4">
            <div className="bg-red-500 p-1.5 rounded-full shrink-0">
              <AlertCircle className="w-4 h-4 text-white" />
            </div>
            <div className="text-right">
              <p className="text-red-700 font-bold text-sm">קוד גישה שגוי</p>
              <p className="text-red-600/70 text-xs font-medium">הגישה נדחתה על ידי המערכת. נסה שוב.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleTokenSubmit} className="space-y-5">
          <div className="relative group">
            <input
              type={showPassword ? 'text' : 'password'}
              value={dashboardToken}
              onChange={(e) => {
                setDashboardToken(e.target.value);
                if (error) setError(false);
              }}
              disabled={isLoading}
              placeholder="הזן טוקן..."
              className={`w-full px-6 py-5 bg-slate-50 border-2 rounded-2xl text-[#1a237e] text-center font-mono text-lg transition-all outline-none ${
                error 
                ? 'border-red-200 focus:border-red-500' 
                : 'border-slate-50 focus:border-[#D4AF37] focus:bg-white focus:shadow-inner'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-[#1a237e] transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading || !dashboardToken.trim()}
            className={`w-full py-5 rounded-2xl font-bold text-white transition-all shadow-xl flex items-center justify-center gap-3 ${
              isLoading || !dashboardToken.trim()
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              : 'bg-[#1a237e] hover:bg-[#283593] hover:shadow-[#1a237e]/20 active:scale-[0.98]'
            }`}
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>התחבר למערכת <ArrowLeft size={18} /></>
            )}
          </button>
        </form>

        <div className="mt-10 pt-6 border-t border-slate-50 flex justify-center">
          <button
            onClick={() => router.push('/invite')}
            className="text-slate-400 text-sm font-semibold hover:text-[#D4AF37] transition-colors flex items-center gap-2"
          >
            צפייה בהזמנה כאורח
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFDFF] flex items-center justify-center font-sans p-6 relative overflow-hidden" dir="rtl">
      
      {/* רקע בהיר ונקי (Off-White) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] right-[-5%] w-[50%] h-[50%] bg-[#FFF9F2] rounded-full blur-[100px] opacity-70" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[50%] h-[50%] bg-[#F2F6FF] rounded-full blur-[100px] opacity-70" />
      </div>

      <Suspense fallback={<div className="text-[#D4AF37] animate-pulse">טוען...</div>}>
        <LoginForm />
      </Suspense>

      <div className="absolute bottom-8 left-0 w-full text-center flex items-center justify-center gap-2 text-slate-300">
         <ShieldCheck size={12} />
         <p className="text-[10px] tracking-[0.4em] uppercase font-bold">
           Yaniv Moradifar • {new Date().getFullYear()}
         </p>
      </div>
    </div>
  );
}