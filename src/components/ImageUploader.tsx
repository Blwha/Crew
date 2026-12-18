import React, { useState, useRef, useCallback, useEffect } from "react";
import { 
  Upload, 
  Camera, 
  Image as ImageIcon, 
  Sparkles, 
  RotateCcw, 
  ZoomIn, 
  Layers, 
  AlertCircle, 
  X,
  FlipHorizontal,
  Zap,
  Smartphone
} from "lucide-react";
import { SAMPLE_IMAGES, LocalizedSampleImage } from "../data/sampleImages";
import { useLanguage } from "../context/LanguageContext";
import { useDevice } from "../context/DeviceContext";

interface ImageUploaderProps {
  onAnalyze: (imageBase64: string, mimeType: string, customNotes?: string) => void;
  isLoading: boolean;
  selectedImage: string | null;
  onClear: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onAnalyze,
  isLoading,
  selectedImage,
  onClear,
}) => {
  const { language, t } = useLanguage();
  const { isMobile, isTablet, isReducedMotion, optimizeImage } = useDevice();
  const [dragOver, setDragOver] = useState(false);
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [customNotes, setCustomNotes] = useState<string>("");
  const [selectedSample, setSelectedSample] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<"environment" | "user">("environment");
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [compressionStats, setCompressionStats] = useState<{
    originalSize: number;
    optimizedSize: number;
    ratio: number;
  } | null>(null);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Format bytes for display
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  // Stop camera stream safely
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
    setCameraError(null);
  }, []);

  // Start live WebRTC camera stream (optimized constraints for mobile/tablet)
  const startCamera = async () => {
    stopCamera();
    setCameraError(null);
    try {
      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: cameraFacing,
          width: { ideal: isMobile ? 1280 : 1920 },
          height: { ideal: isMobile ? 720 : 1080 },
        },
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraActive(true);
    } catch (err: any) {
      console.error("Camera access error:", err);
      setCameraError(t.cameraAccessError);
    }
  };

  // Toggle camera direction
  const toggleCameraFacing = async () => {
    setCameraFacing((prev) => (prev === "environment" ? "user" : "environment"));
  };

  useEffect(() => {
    if (isCameraActive) {
      startCamera();
    }
  }, [cameraFacing]);

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // Capture frame from live video
  const capturePhoto = async () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 1280;
    canvas.height = videoRef.current.videoHeight || 720;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const rawDataUrl = canvas.toDataURL("image/jpeg", 0.92);
      stopCamera();
      setSelectedSample(null);

      // Perform fast device-tailored compression
      try {
        setIsCompressing(true);
        const result = await optimizeImage(rawDataUrl);
        setCompressionStats({
          originalSize: result.originalSize,
          optimizedSize: result.optimizedSize,
          ratio: result.compressionRatio,
        });
        handleImageLoaded(result.dataUrl, result.mimeType);
      } catch {
        handleImageLoaded(rawDataUrl, "image/jpeg");
      } finally {
        setIsCompressing(false);
      }
    }
  };

  // Process File with intelligent client-side compression
  const processFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert(t.imageOnlyAlert);
      return;
    }
    setSelectedSample(null);
    stopCamera();

    try {
      setIsCompressing(true);
      const result = await optimizeImage(file);
      setCompressionStats({
        originalSize: result.originalSize,
        optimizedSize: result.optimizedSize,
        ratio: result.compressionRatio,
      });
      handleImageLoaded(result.dataUrl, result.mimeType);
    } catch (err) {
      console.warn("Client optimization fallback:", err);
      // Direct fallback
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          handleImageLoaded(e.target.result as string, file.type);
        }
      };
      reader.readAsDataURL(file);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleImageLoaded = (dataUrl: string, type: string) => {
    setMimeType(type);
    setZoomLevel(1);
    onAnalyze(dataUrl, type, customNotes);
  };

  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  // Handle Preset Selection
  const handleSelectSample = (sample: LocalizedSampleImage) => {
    setSelectedSample(sample.id);
    setCompressionStats(null);
    stopCamera();
    setMimeType("image/svg+xml");
    setZoomLevel(1);
    const title = sample.titles[language] || sample.title;
    const desc = sample.descriptions[language] || sample.description;
    setCustomNotes(`[Sample] ${title}: ${desc}`);
    onAnalyze(sample.dataUrl, "image/svg+xml", `[Sample] ${title}: ${desc}`);
  };

  const handleTriggerAnalysis = () => {
    if (selectedImage) {
      onAnalyze(selectedImage, mimeType, customNotes);
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Upload Box */}
      <div
        id="image-dropzone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative rounded-xl border transition-all duration-200 overflow-hidden ${
          dragOver
            ? "border-emerald-500 bg-emerald-950/30 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            : selectedImage
            ? "border-white/15 bg-[#0d0f14] shadow-2xl shadow-black"
            : "border-dashed border-white/10 hover:border-emerald-500/40 bg-[#0d0f14]/80"
        }`}
      >
        {/* Standard File Picker */}
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              processFile(e.target.files[0]);
            }
          }}
        />

        {/* Native Mobile Camera Trigger */}
        <input
          type="file"
          ref={nativeCameraInputRef}
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              processFile(e.target.files[0]);
            }
          }}
        />

        {/* Camera active mode */}
        {isCameraActive ? (
          <div className="p-3 sm:p-4 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[360px] bg-[#050608]">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-lg overflow-hidden bg-black border border-white/10 shadow-inner">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 pointer-events-none p-4 flex items-center justify-center">
                {/* Reticle Corners */}
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-l-2 border-emerald-400 absolute top-3 sm:top-4 left-3 sm:left-4" />
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-r-2 border-emerald-400 absolute top-3 sm:top-4 right-3 sm:right-4" />
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-l-2 border-emerald-400 absolute bottom-3 sm:bottom-4 left-3 sm:left-4" />
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-r-2 border-emerald-400 absolute bottom-3 sm:bottom-4 right-3 sm:right-4" />
                
                {/* Center scan indicator */}
                <div className="px-2.5 py-1 bg-black/80 backdrop-blur border border-emerald-500/30 rounded text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                  {t.alignReticle}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-4">
              <button
                type="button"
                onClick={capturePhoto}
                disabled={isCompressing}
                className="px-5 py-2.5 min-h-[44px] bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold tracking-wider rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.4)] flex items-center space-x-2 text-xs transition active:scale-95"
              >
                <Camera className="w-4 h-4" />
                <span>{isCompressing ? t.scanningBtn : t.captureBtn}</span>
              </button>
              <button
                type="button"
                onClick={toggleCameraFacing}
                className="p-2.5 min-h-[44px] min-w-[44px] rounded-lg bg-[#0d0f14] hover:bg-slate-800 text-slate-300 border border-white/10 flex items-center justify-center transition"
                title="Toggle Camera Direction"
              >
                <FlipHorizontal className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={stopCamera}
                className="p-2.5 min-h-[44px] min-w-[44px] rounded-lg bg-[#0d0f14] hover:bg-slate-800 text-slate-400 hover:text-white border border-white/10 flex items-center justify-center transition"
                title="Close Camera"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : selectedImage ? (
          /* Preview Mode with Immersive HUD Reticle */
          <div className="p-3 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-mono tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {t.opticalInputReady}
                </span>
                {selectedSample && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-emerald-300 border border-emerald-500/20">
                    {t.presetSampleBadge}
                  </span>
                )}
                {compressionStats && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-emerald-400" />
                    <span>{formatBytes(compressionStats.originalSize)} ➔ {formatBytes(compressionStats.optimizedSize)}</span>
                    <span className="text-emerald-400 font-bold">(-{compressionStats.ratio}%)</span>
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-2 font-mono">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => (z === 1 ? 1.75 : z === 1.75 ? 2.5 : 1))}
                  className="px-2.5 py-1 min-h-[36px] text-[11px] rounded bg-[#0a0c10] hover:bg-slate-800 text-slate-300 border border-white/10 flex items-center space-x-1 transition"
                  title={t.magBtn}
                >
                  <ZoomIn className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.magBtn} {zoomLevel}x</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClear();
                    setSelectedSample(null);
                    setCompressionStats(null);
                  }}
                  className="px-2.5 py-1 min-h-[36px] text-[11px] rounded bg-[#0a0c10] hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-white/10 flex items-center space-x-1 transition"
                  title={t.resetBtn}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.resetBtn}</span>
                </button>
              </div>
            </div>

            {/* Immersive Forensic Optical Viewport */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-lg overflow-hidden bg-[#050608] border border-white/10 flex items-center justify-center group shadow-2xl">
              {/* Background Grid & Vignette Overlay */}
              <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none z-10" />
              <div className="absolute inset-0 bg-radial-vignette opacity-70 pointer-events-none z-10" />

              {/* Laser Scanline Effect (Active only when needed, disabled on reduced motion or idle) */}
              {isLoading && !isReducedMotion && (
                <div className="w-full h-[1.5px] bg-emerald-400/60 absolute z-20 pointer-events-none shadow-[0_0_10px_#34d399] animate-scanline" />
              )}

              {/* Cyber Reticle HUD Corners */}
              <div className="absolute top-3 left-3 w-5 h-5 sm:w-6 sm:h-6 border-l-2 border-t-2 border-emerald-400/80 z-20 pointer-events-none" />
              <div className="absolute top-3 right-3 w-5 h-5 sm:w-6 sm:h-6 border-r-2 border-t-2 border-emerald-400/80 z-20 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-5 h-5 sm:w-6 sm:h-6 border-l-2 border-b-2 border-emerald-400/80 z-20 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-5 h-5 sm:w-6 sm:h-6 border-r-2 border-b-2 border-emerald-400/80 z-20 pointer-events-none" />

              {/* Center Target Crosshair */}
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center opacity-25 group-hover:opacity-60 transition-opacity">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-dashed border-emerald-400/60 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-emerald-400/80" />
                </div>
              </div>

              {/* Sensor Badges */}
              <div className="absolute bottom-2.5 left-2.5 z-20 flex flex-col gap-0.5 pointer-events-none">
                <div className="px-1.5 py-0.5 bg-black/75 backdrop-blur border border-white/10 rounded text-[8px] sm:text-[9px] font-mono tracking-wider text-slate-400">
                  <span className="text-emerald-400">●</span> {t.imageOptimizedBadge}
                </div>
              </div>

              {/* Actual Image with zoom transform */}
              <div
                className="w-full h-full flex items-center justify-center transition-transform duration-200"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={selectedImage}
                  alt="Inspection Target"
                  className="max-h-full max-w-full object-contain relative z-0"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Custom context input */}
            <div className="space-y-1.5 pt-1">
              <label htmlFor="custom-notes" className="text-[11px] font-mono tracking-wide text-slate-400 flex items-center justify-between">
                <span>{t.notesLabel}</span>
                <span className="text-[10px] text-slate-500">{t.optionalBadge}</span>
              </label>
              <div className="flex gap-2">
                <input
                  id="custom-notes"
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="flex-1 px-3 py-2 text-xs rounded-lg bg-[#050608] border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={handleTriggerAnalysis}
                  disabled={isLoading}
                  className="px-4 py-2 min-h-[40px] bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-mono font-bold tracking-wider rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] text-xs flex items-center space-x-1.5 shrink-0 transition active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isLoading ? t.scanningBtn : t.reanalyzeBtn}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Empty / Upload Prompt View */
          <div className="p-6 sm:p-10 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#0a0c10] border border-white/10 flex items-center justify-center text-slate-400 shadow-inner group-hover:scale-105 transition">
              <Upload className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            </div>

            <div className="space-y-1 max-w-sm">
              <p className="text-xs sm:text-sm font-mono tracking-wider font-semibold text-white uppercase">
                {t.dropzoneTitle}
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                {t.dropzoneSub}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              {/* Native Camera Capture Button for Mobile Devices */}
              {isMobile && (
                <button
                  type="button"
                  onClick={() => nativeCameraInputRef.current?.click()}
                  className="px-4 py-2.5 min-h-[44px] text-xs font-mono font-semibold tracking-wider rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center space-x-1.5 transition active:scale-95"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>{t.nativeCameraBtn}</span>
                </button>
              )}

              {/* Standard File Explorer Picker */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`px-4 py-2.5 min-h-[44px] text-xs font-mono font-semibold tracking-wider rounded-lg flex items-center space-x-1.5 transition active:scale-95 ${
                  isMobile
                    ? "bg-[#0a0c10] hover:bg-[#161a22] text-slate-200 border border-white/10"
                    : "bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{t.selectFileBtn}</span>
              </button>

              {/* Optical WebRTC Camera Scanner */}
              <button
                type="button"
                onClick={startCamera}
                className="px-4 py-2.5 min-h-[44px] text-xs font-mono font-semibold tracking-wider rounded-lg bg-[#0a0c10] hover:bg-[#161a22] text-slate-200 border border-white/10 flex items-center space-x-1.5 transition active:scale-95"
              >
                <Camera className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.cameraBtn}</span>
              </button>
            </div>

            {cameraError && (
              <p className="text-xs text-rose-400 font-mono flex items-center gap-1 mt-2">
                <AlertCircle className="w-3.5 h-3.5" />
                {cameraError}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Preset Test Samples for Instant Demo */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-slate-400 uppercase">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t.calibrationSamplesTitle}</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
            {t.calibrationSamplesSub}
          </span>
        </div>

        {/* Adaptive Grid: 2 cols on mobile, 3 cols on tablet, 5 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {SAMPLE_IMAGES.map((sample) => {
            const isSelected = selectedSample === sample.id;
            const title = sample.titles[language] || sample.title;
            const desc = sample.descriptions[language] || sample.description;

            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                disabled={isLoading}
                className={`p-2 rounded-lg text-left border transition relative flex flex-col justify-between group overflow-hidden ${
                  isSelected
                    ? "bg-emerald-950/40 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    : sample.category === "mold"
                    ? "bg-[#0d0f14] hover:bg-[#141720] border-white/10 hover:border-rose-500/40"
                    : "bg-[#0d0f14] hover:bg-[#141720] border-white/10 hover:border-amber-500/40"
                }`}
              >
                <div className="aspect-square w-full rounded overflow-hidden bg-[#050608] mb-1.5 border border-white/5 flex items-center justify-center p-1">
                  <img
                    src={sample.previewUrl}
                    alt={title}
                    className="w-full h-full object-cover rounded"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded uppercase ${
                        sample.category === "mold"
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {sample.category === "mold" ? t.moldTag : t.stainTag}
                    </span>
                  </div>
                  <h4 className="text-[11px] font-semibold text-slate-200 line-clamp-1 group-hover:text-white mt-1">
                    {title}
                  </h4>
                  <p className="text-[10px] text-slate-500 line-clamp-2 leading-tight">
                    {desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

