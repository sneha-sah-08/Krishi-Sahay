import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, Leaf, AlertTriangle, Check } from 'lucide-react';
import { useAppStore, t } from '@/lib/store';
import { analyzeCropImage } from '@/lib/api';

const ImageQueryScreen = () => {
  const { language } = useAppStore();
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    disease: string;
    description: string;
    treatment: string[];
    confidence: number;
  } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setResult(null);
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(f);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    try {
      const res = await analyzeCropImage(file);
      setResult(res);
    } catch {
      // handle error
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setFile(null);
    setResult(null);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-gradient-primary px-4 py-3 shadow-card">
        <h1 className="text-primary-foreground font-bold text-lg">{t('camera', language)}</h1>
        <p className="text-primary-foreground/70 text-xs font-medium">Upload a photo of your crop for diagnosis</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-md mx-auto space-y-5">
          {/* Upload Area */}
          {!image ? (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => fileRef.current?.click()}
              className="w-full aspect-[4/3] rounded-2xl border-2 border-dashed border-primary/30 bg-muted/50 flex flex-col items-center justify-center gap-3 transition-colors hover:bg-muted"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
                <Camera className="w-8 h-8 text-primary-foreground" />
              </div>
              <p className="text-foreground font-bold text-base">{t('uploadPhoto', language)}</p>
              <p className="text-muted-foreground text-sm">Tap to take photo or select from gallery</p>
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <img
                src={image}
                alt="Crop preview"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-card"
              />
              <button
                onClick={reset}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-foreground/60 text-background flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </motion.div>
          )}

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageSelect}
            className="hidden"
          />

          {/* Analyze Button */}
          {image && !result && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-bold text-lg shadow-elevated disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                  />
                  Analyzing...
                </>
              ) : (
                <>
                  <Leaf className="w-5 h-5" />
                  {t('analyze', language)}
                </>
              )}
            </motion.button>
          )}

          {/* Analysis shimmer */}
          {isAnalyzing && (
            <div className="space-y-3">
              <div className="h-6 w-3/4 rounded-lg shimmer" />
              <div className="h-20 rounded-xl shimmer" />
              <div className="h-32 rounded-xl shimmer" />
            </div>
          )}

          {/* Result Card */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
              >
                {/* Disease header */}
                <div className="bg-card rounded-2xl border border-border p-4 shadow-card">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{result.disease}</h3>
                      <div className="flex items-center gap-1.5">
                        <div className="h-1.5 w-20 rounded-full bg-muted overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${result.confidence}%` }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="h-full rounded-full bg-gradient-primary"
                          />
                        </div>
                        <span className="text-xs font-bold text-primary">{result.confidence}%</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.description}</p>
                </div>

                {/* Treatment */}
                <div className="bg-card rounded-2xl border border-border p-4 shadow-card">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                    Recommended Treatment
                  </p>
                  <div className="space-y-2">
                    {result.treatment.map((step, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="flex items-start gap-2.5"
                      >
                        <div className="w-5 h-5 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </div>
                        <p className="text-sm text-foreground font-medium">{step}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={reset}
                  className="w-full py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm"
                >
                  Scan Another Crop
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ImageQueryScreen;
