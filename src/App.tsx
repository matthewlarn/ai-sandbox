import { useState } from "react";
import { FaultyTerminalBackground } from "./Component";
import { RefreshCw, Play, Pause, Settings2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BBSLoginOverlay from "./BBSLoginOverlay";

export default function App() {
  const [key, setKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [subjectLabel, setSubjectLabel] = useState("EMERALD EYE");

  const [config, setConfig] = useState({
    scale: 1.6,
    scanlineIntensity: 1.0,
    glitchAmount: 1.35,
    curvature: 0.14,
    brightness: 1.05,
    tint: "#b6ffcc",
  });

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0b0c0f]">
      <FaultyTerminalBackground
        key={key}
        scale={config.scale}
        gridMul={[2, 1]}
        digitSize={1.15}
        timeScale={1}
        pause={isPaused}
        scanlineIntensity={config.scanlineIntensity}
        glitchAmount={config.glitchAmount}
        flickerAmount={1}
        noiseAmp={1}
        chromaticAberration={2}
        dither={0.12}
        curvature={config.curvature}
        tint={config.tint}
        mouseReact
        mouseStrength={0.5}
        pageLoadAnimation
        brightness={config.brightness}
        className="absolute inset-0 z-0"
      />

      <div className="absolute inset-0 z-10">
        <BBSLoginOverlay
          bbsName="THROWBACK BBS"
          tagline="H7 BLOCKTRONICS"
          subjectLabel={subjectLabel}
          menuItems={["LOGIN", "APPLY FOR ACCOUNT", "PAGE SYSOP", "LOGOFF"]}
        />
      </div>

      <div className="absolute right-10 bottom-10 z-20 flex gap-4">
        <button
          onClick={() => setShowControls(!showControls)}
          className="pointer-events-auto rounded-full border border-white/20 bg-white/10 p-4 text-white shadow-2xl backdrop-blur-md transition-all hover:bg-white/20"
        >
          <Settings2 size={24} />
        </button>

        <button
          onClick={() => setKey((prev) => prev + 1)}
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/20 bg-white/10 p-4 text-white shadow-2xl backdrop-blur-md transition-all hover:bg-white/20"
        >
          <RefreshCw size={24} className={key > 0 ? "animate-spin-slow" : ""} />
          <span className="pr-2 text-sm font-medium">Reply</span>
        </button>
      </div>

      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: 20 }}
            className="pointer-events-auto absolute right-10 bottom-28 z-30 w-72 rounded-2xl border border-white/10 bg-black/80 p-6 text-white backdrop-blur-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-xs tracking-widest text-white/50 uppercase">
                BBS Params
              </h3>
              <button onClick={() => setIsPaused(!isPaused)}>
                {isPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="font-mono text-[10px] tracking-widest text-white/40 uppercase">
                  Subject Label
                </div>
                <input
                  value={subjectLabel}
                  onChange={(e) => setSubjectLabel(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/10 px-3 py-2 font-mono text-[12px] outline-none"
                  placeholder="EMERALD EYE"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[10px] text-white/40 uppercase">
                  <span>Glitch</span>
                  <span>{config.glitchAmount.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.05"
                  value={config.glitchAmount}
                  onChange={(e) =>
                    setConfig({ ...config, glitchAmount: parseFloat(e.target.value) })
                  }
                  className="h-1 w-full appearance-none rounded-full bg-white/10 accent-blue-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[10px] text-white/40 uppercase">
                  <span>Curvature</span>
                  <span>{config.curvature.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="0.5"
                  step="0.01"
                  value={config.curvature}
                  onChange={(e) =>
                    setConfig({ ...config, curvature: parseFloat(e.target.value) })
                  }
                  className="h-1 w-full appearance-none rounded-full bg-white/10 accent-blue-500"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
