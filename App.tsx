
import React, { useState } from 'react';
import Header from './components/Header';
import PhotoUpload from './components/PhotoUpload';
import SettingsPanel from './components/SettingsPanel';
import { UploadedPhoto, ReunifyState, CustomSettings } from './types';
import { generateReunifiedImage } from './services/geminiService';

const App: React.FC = () => {
  const [childPhoto, setChildPhoto] = useState<UploadedPhoto | null>(null);
  const [adultPhoto, setAdultPhoto] = useState<UploadedPhoto | null>(null);
  const [settings, setSettings] = useState<CustomSettings>({
    hugIntensity: 50,
    lightingSoftness: 50,
    blurLevel: 20,
  });
  const [status, setStatus] = useState<ReunifyState>({
    isGenerating: false,
    resultUrl: null,
    error: null,
  });

  const handleReunify = async () => {
    if (!childPhoto || !adultPhoto) return;

    setStatus({ isGenerating: true, resultUrl: null, error: null });

    try {
      const result = await generateReunifiedImage(childPhoto.base64, adultPhoto.base64, settings);
      setStatus({ isGenerating: false, resultUrl: result, error: null });
    } catch (err: any) {
      setStatus({ 
        isGenerating: false, 
        resultUrl: null, 
        error: err.message || "An unexpected error occurred. Please try again." 
      });
    }
  };

  const handleReset = () => {
    setChildPhoto(null);
    setAdultPhoto(null);
    setStatus({ isGenerating: false, resultUrl: null, error: null });
  };

  const canSubmit = childPhoto && adultPhoto && !status.isGenerating;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />

      <main className="max-w-5xl mx-auto px-6">
        {status.resultUrl ? (
          <div className="space-y-8 animate-in fade-in duration-700">
            <div className="bg-white p-4 md:p-8 rounded-3xl shadow-xl border border-gray-100 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">A Memory Rediscovered</h2>
              <div className="relative group max-w-3xl mx-auto overflow-hidden rounded-2xl shadow-inner bg-gray-50">
                <img 
                  src={status.resultUrl} 
                  alt="Reunified result" 
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href={status.resultUrl} 
                  download="reunify-memory.png"
                  className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-200"
                >
                  Download Memory
                </a>
                <button 
                  onClick={handleReset}
                  className="px-8 py-3 bg-white text-gray-600 border border-gray-200 font-semibold rounded-full hover:bg-gray-50 transition-colors"
                >
                  Create Another
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-8">
                <PhotoUpload 
                  label="The Past" 
                  description="Upload a photo of yourself as a child"
                  currentPhoto={childPhoto}
                  onPhotoSelect={setChildPhoto}
                />
                <PhotoUpload 
                  label="The Present" 
                  description="Upload a recent photo of yourself"
                  currentPhoto={adultPhoto}
                  onPhotoSelect={setAdultPhoto}
                />
              </div>
              
              <div className="flex flex-col h-full">
                <SettingsPanel 
                  settings={settings} 
                  onChange={setSettings} 
                  disabled={status.isGenerating}
                />
                
                <div className="mt-auto pt-8 flex flex-col items-center">
                  <button
                    disabled={!canSubmit}
                    onClick={handleReunify}
                    className={`
                      w-full relative px-12 py-5 rounded-full text-lg font-bold transition-all transform active:scale-95
                      ${canSubmit 
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl hover:shadow-indigo-200 hover:-translate-y-1' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                    `}
                  >
                    {status.isGenerating ? (
                      <div className="flex items-center justify-center space-x-3">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Blending Eras...</span>
                      </div>
                    ) : (
                      "Reunify Your Story"
                    )}
                  </button>

                  {status.isGenerating && (
                    <div className="mt-8 space-y-4 w-full">
                      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 animate-[progress_30s_linear_forwards]" style={{width: '10%'}}></div>
                      </div>
                      <p className="text-xs text-center text-gray-500 italic">
                        Applying your personal touch to the memory...
                      </p>
                    </div>
                  )}

                  {status.error && (
                    <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm w-full text-center">
                      <p className="font-semibold text-xs uppercase tracking-wider mb-1">Generation Failed</p>
                      <p className="text-xs">{status.error}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="mt-20 border-t border-gray-100 pt-10 text-center px-6">
        <p className="text-sm text-gray-400">
          Powered by Gemini 2.5 Flash Image. Your personal settings directly influence the creative process.
        </p>
      </footer>

      <style>{`
        @keyframes progress {
          0% { width: 10%; }
          10% { width: 15%; }
          30% { width: 45%; }
          60% { width: 75%; }
          90% { width: 95%; }
          100% { width: 98%; }
        }
      `}</style>
    </div>
  );
};

export default App;
