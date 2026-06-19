import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  bbsName?: string;
  tagline?: string;
  subjectLabel?: string;
  menuItems?: string[];
};

function clampIndex(i: number, len: number) {
  if (len <= 0) return 0;
  return ((i % len) + len) % len;
}

export default function BBSLoginOverlay({
  bbsName = "THROWBACK BBS",
  tagline = "H7 BLOCKTRONICS",
  subjectLabel = "EMERALD EYE",
  menuItems = ["LOGIN", "APPLY FOR ACCOUNT", "PAGE SYSOP", "LOGOFF"],
}: Props) {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSelected((s) => clampIndex(s + 1, menuItems.length));
    }, 2200);
    return () => window.clearInterval(id);
  }, [menuItems.length]);

  const selectedItem = useMemo(
    () => menuItems[clampIndex(selected, menuItems.length)],
    [menuItems, selected],
  );

  return (
    <div className="relative z-10 flex h-full w-full items-center justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-[min(980px,92vw)] aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-black/35 shadow-2xl backdrop-blur-[2px]"
      >
        <div className="px-6 pt-5 pb-3">
          <div className="text-center font-mono text-[11px] tracking-[0.35em] text-white/70">
            {bbsName}
          </div>

          <div className="mt-2 select-none text-center font-mono text-[44px] leading-[0.9] tracking-tight text-white mix-blend-screen">
            GHOSTSTACK
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 px-6 pb-6">
          <div className="col-span-8">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/25">
              <div className="p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55">
                  Subject
                </div>

                <motion.div
                  animate={{
                    filter: ["brightness(1)", "brightness(1.15)", "brightness(1)"],
                  }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="mt-3"
                >
                  <div className="h-[310px] rounded-lg border border-white/10 bg-gradient-to-br from-white/10 to-white/0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="font-mono text-[28px] leading-tight text-white/85">
                        {subjectLabel}
                      </div>
                      <div className="mt-2 font-mono text-[11px] tracking-[0.25em] text-white/50">
                        ANSI ART SLOT
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(255,255,255,0.10) 0px, rgba(255,255,255,0.10) 1px, rgba(0,0,0,0) 3px, rgba(0,0,0,0) 6px)",
                }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="font-mono text-[10px] tracking-[0.22em] text-white/45">
                {tagline}
              </div>
              <div className="font-mono text-[10px] tracking-[0.22em] text-white/45">
                STATUS: ONLINE
              </div>
            </div>
          </div>

          <div className="col-span-4">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/35">
              <div className="border-b border-white/10 bg-fuchsia-600/70 px-4 py-3">
                <div className="font-mono text-[12px] tracking-[0.2em] text-black/90">
                  {bbsName}
                </div>
              </div>

              <div className="p-4">
                <div className="space-y-2">
                  {menuItems.map((item, idx) => {
                    const isSelected = idx === clampIndex(selected, menuItems.length);
                    return (
                      <div key={item} className="flex items-center gap-2">
                        <motion.span
                          animate={{ opacity: isSelected ? [0, 1, 0, 1] : 0 }}
                          transition={{ duration: 1.1, repeat: Infinity }}
                          className="w-3 font-mono text-[12px] text-emerald-300"
                        >
                          ▋
                        </motion.span>

                        <motion.div
                          animate={
                            isSelected ? { opacity: [0.65, 1, 0.65] } : { opacity: 0.75 }
                          }
                          transition={{ duration: 1.2, repeat: isSelected ? Infinity : 0 }}
                          className={[
                            "font-mono text-[12px] tracking-[0.12em] uppercase",
                            isSelected ? "text-emerald-200" : "text-white/70",
                          ].join(" ")}
                        >
                          {item}
                        </motion.div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-lg border border-white/10 bg-black/30 p-3">
                  <div className="font-mono text-[10px] tracking-[0.22em] text-white/50">
                    Selected
                  </div>
                  <div className="mt-1 font-mono text-[12px] tracking-[0.12em] text-white/80">
                    {selectedItem}
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              aria-hidden
              animate={{ opacity: [0.05, 0.18, 0.08] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="mt-3 h-10 rounded-xl border border-white/10 bg-white/5"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
