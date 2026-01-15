import React, { useState, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import api from "../../api/axios"; 
import Navbar from "../../components/layout/Navbar"; // <--- 1. Import Navbar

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
    <div className="min-h-screen bg-slate-50">
      {/* --- 2. ADD NAVBAR --- */}
      <Navbar />

      {/* --- 3. WRAPPER WITH TOP PADDING --- */}
      <div className="pt-24 pb-12 px-4">
        
        <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg border border-slate-100">
          <h1 className="text-2xl font-bold mb-6 text-center text-slate-800 flex items-center justify-center gap-2">
            🌱 <span className="text-green-700">Plant Doctor</span>
          </h1>

          {/* Mode Toggle */}
          <div className="flex justify-center mb-6 gap-2">
            <button
              onClick={() => setMode("guide")}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                mode === "guide" 
                  ? "bg-green-600 text-white shadow-md shadow-green-200" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              General Guide
            </button>
            <button
              onClick={() => setMode("diagnosis")}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                mode === "diagnosis" 
                  ? "bg-red-500 text-white shadow-md shadow-red-200" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Diagnose Disease
            </button>
          </div>

          {/* Camera Area */}
          <div className="relative mb-6 rounded-xl overflow-hidden bg-black h-64 flex items-center justify-center shadow-inner">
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
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-3">
            {!imgSrc ? (
              <button
                onClick={capture}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-100"
              >
                Capture Photo
              </button>
            ) : (
              <>
                <button
                  onClick={analyzePlant}
                  disabled={loading}
                  className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 disabled:bg-green-300 disabled:cursor-not-allowed transition shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>Processing...</>
                  ) : (
                    <>Analyze Plant</>
                  )}
                </button>
                <button
                  onClick={retake}
                  disabled={loading}
                  className="w-full py-2 text-slate-500 font-medium hover:text-slate-800 transition"
                >
                  Retake Photo
                </button>
              </>
            )}
          </div>

          {/* Results Display */}
          {result && (
            <div className="mt-6 p-5 bg-slate-50 rounded-xl border border-slate-200 animate-fade-in">
              <h3 className="font-bold text-lg mb-2 text-slate-800">
                {result.type === "guide" ? result.data.common_name : result.plant}
              </h3>
              <div className="prose prose-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
                {result.type === "guide" 
                  ? result.data.care_guide 
                  : result.advice}
              </div>
              {result.type === "guide" && (
                 <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-green-600 font-bold uppercase tracking-wide">
                    Source: {result.data.created_at === result.data.updated_at ? "Fresh AI Analysis" : "Database Cache"}
                 </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantScanner;