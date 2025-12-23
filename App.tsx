
import React, { useState, useCallback, useEffect } from 'react';
import { generateSmartGreeting } from './services/geminiService';
import { Greeting, AppStatus } from './types';
import { GreetingCard } from './components/GreetingCard';
import { supabase } from './services/supabase';
import { Auth } from './components/Auth';
import { Session } from '@supabase/supabase-js';

const App: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [appReady, setAppReady] = useState(false);

  // Initialize Auth
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAppReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchGreeting = useCallback(async () => {
    setStatus(AppStatus.LOADING);
    setError(null);
    try {
      const data = await generateSmartGreeting();
      setGreeting(data);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch greeting. Please try again.");
      setStatus(AppStatus.ERROR);
    }
  }, []);

  // Fetch greeting when session is established
  useEffect(() => {
    if (session) {
      fetchGreeting();
    }
  }, [session, fetchGreeting]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  if (!appReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-indigo-50">
      <header className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <span className="font-bold text-slate-800 tracking-tight text-xl">GeminiHello</span>
        </div>
        
        {session && (
          <div className="flex items-center space-x-4 pointer-events-auto">
            <span className="hidden md:block text-sm font-medium text-slate-500">
              {session.user.email}
            </span>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-white text-slate-700 text-sm font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all shadow-sm"
            >
              Sign Out
            </button>
          </div>
        )}
      </header>

      <main className="w-full flex flex-col items-center max-w-4xl pt-20">
        {!session ? (
          <div className="w-full flex flex-col items-center">
             <div className="text-center mb-12">
              <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">
                Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Greetings.</span>
              </h1>
              <p className="text-slate-500 text-lg max-w-md mx-auto">
                Sign in to experience AI-generated greetings from every corner of the globe.
              </p>
            </div>
            <Auth />
          </div>
        ) : (
          <>
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">
                Hello <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">World.</span>
              </h1>
              <p className="text-slate-500 text-lg max-w-md mx-auto">
                Experience the world's first greeting powered by Gemini 3 Flash. Simple, yet globally aware.
              </p>
            </div>

            <div className="relative w-full flex flex-col items-center min-h-[400px]">
              {status === AppStatus.LOADING && (
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                  <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                  <p className="text-slate-400 font-medium animate-pulse">Asking Gemini for a greeting...</p>
                </div>
              )}

              {status === AppStatus.ERROR && (
                <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 text-center">
                  <p className="font-semibold mb-2">Oops!</p>
                  <p className="text-sm">{error}</p>
                  <button 
                    onClick={fetchGreeting}
                    className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              )}

              {status === AppStatus.SUCCESS && greeting && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <GreetingCard greeting={greeting} />
                </div>
              )}
            </div>

            <div className="mt-12">
              <button
                onClick={fetchGreeting}
                disabled={status === AppStatus.LOADING}
                className={`
                  group relative px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold overflow-hidden shadow-2xl shadow-indigo-200
                  transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative flex items-center space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                  </svg>
                  <span>Refresh Greeting</span>
                </span>
              </button>
            </div>
          </>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-8 flex justify-center">
        <p className="text-slate-400 text-xs font-medium tracking-widest uppercase">
          Powered by Google Gemini 3 Flash & Supabase Auth
        </p>
      </footer>
    </div>
  );
};

export default App;
