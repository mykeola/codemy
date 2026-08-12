import React, { useState, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import api from "../../api/axios";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const PlantScanner = () => {
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState("guide"); // 'guide' or 'diagnosis'

  // 1. Capture Image
  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
  }, [webcamRef]);

  // 2. Send to Laravel
  const analyzePlant = async () => {
    if (!imgSrc) return;
    setLoading(true);
    setResult(null);

    // Convert Base64 to Blob
    const blob = await fetch(imgSrc).then((res) => res.blob());
    const formData = new FormData();
    formData.append("image", blob);
    formData.append("type", mode); // 'guide' (cached) or 'diagnosis' (fresh)

    try {
      const response = await api.post("/plant/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(response.data);
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        alert(error.response.data.message); // Shows: "Please upload the image again..."
      } else {
        console.error("Analysis failed:", error);
        alert("Failed to analyze plant. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  const retake = () => {
    setImgSrc(null);
    setResult(null);
  };

  return (
    <div className="font-sans text-slate-400 bg-slate-950 min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 w-full pt-32 pb-24 px-6 relative">
        <div className="absolute top-0 w-full h-full -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-xl mx-auto p-8 md:p-10 bg-slate-900/50 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-800 relative z-10">
          <div className="text-center mb-8">
            <span className="inline-flex items-center px-4 py-1.5 bg-slate-900 border border-slate-800 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm mb-4">
              AI Assistant
            </span>
            <h1 className="text-3xl md:text-4xl font-black text-white flex items-center justify-center gap-3">
              Plant <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Doctor</span>
            </h1>
          </div>

          {/* Mode Toggle */}
          <div className="flex justify-center mb-8 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 max-w-sm mx-auto">
            <button
              onClick={() => setMode("guide")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "guide"
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                  : "bg-transparent text-slate-400 hover:text-white"
                }`}
            >
              General Guide
            </button>
            <button
              onClick={() => setMode("diagnosis")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "diagnosis"
                  ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                  : "bg-transparent text-slate-400 hover:text-white"
                }`}
            >
              Diagnose Disease
            </button>
          </div>

          {/* Camera Area */}
          <div className="relative mb-8 rounded-2xl overflow-hidden bg-slate-950 h-72 md:h-80 flex items-center justify-center border border-slate-800 shadow-inner group">
            {!imgSrc ? (
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="w-full h-full object-cover"
              />
            ) : (
              <img src={imgSrc} alt="Captured" className="w-full h-full object-cover" />
            )}

            {/* Corner brackets overlay for scanning effect */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-emerald-500/50 rounded-tl-lg pointer-events-none group-hover:border-emerald-400 transition-colors" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-emerald-500/50 rounded-tr-lg pointer-events-none group-hover:border-emerald-400 transition-colors" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-emerald-500/50 rounded-bl-lg pointer-events-none group-hover:border-emerald-400 transition-colors" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-emerald-500/50 rounded-br-lg pointer-events-none group-hover:border-emerald-400 transition-colors" />
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-4">
            {!imgSrc ? (
              <button
                onClick={capture}
                className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 active:scale-[0.98]"
              >
                Capture Photo
              </button>
            ) : (
              <>
                <button
                  onClick={analyzePlant}
                  disabled={loading}
                  className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-400 disabled:bg-emerald-500/30 disabled:text-emerald-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing Structure...
                    </>
                  ) : (
                    <>Analyze Plant</>
                  )}
                </button>
                <button
                  onClick={retake}
                  disabled={loading}
                  className="w-full py-3 text-slate-400 font-semibold hover:text-white transition-colors bg-slate-900 border border-slate-800 rounded-xl"
                >
                  Retake Photo
                </button>
              </>
            )}
          </div>

          {/* Results Display */}
          {result && (
            <div className="mt-8 p-6 bg-slate-950 rounded-2xl border border-slate-800 animate-fade-in relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
              <h3 className="font-bold text-xl mb-4 text-white pl-2">
                {result.type === "guide" ? result.data.common_name : result.plant}
              </h3>
              <div className="prose prose-slate prose-invert prose-sm whitespace-pre-wrap leading-relaxed max-w-none px-2">
                {result.type === "guide"
                  ? result.data.care_guide
                  : result.advice}
              </div>
              {result.type === "guide" && (
                <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-emerald-500 font-bold uppercase tracking-widest pl-2">
                  Source: {result.data.created_at === result.data.updated_at ? "Fresh AI Analysis" : "Database Cache"}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PlantScanner;