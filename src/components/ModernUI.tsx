import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, LockOpen, Play, Star } from "lucide-react";
import { appOwner, type Faculty } from "../data/quizData";
import { useApp } from "../context/AppContext";
import { argbToHex, darkenHex } from "../lib/i18n";
import hiraalLogoImg from "../assets/images/hiraal_logo_sm.jpg";

export function HiraalLogoMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 8.5L27.4 18.2L37.6 19.3L29.6 25.6L31.4 31.8L24 27.6L16.6 31.8L18.4 25.6L10.4 19.3L20.6 18.2L24 8.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M7 36.5C14.5 29.5 28.5 26.8 41 31.2C33.5 29.6 18.5 31.6 10.2 38.8L7 36.5Z"
        fill="#F59E0B"
      />
    </svg>
  );
}

export function HiraalBrandIcon({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#D8A04D]/40 shadow-md shrink-0 flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        background: "#11213A",
      }}
    >
      {!imgFailed ? (
        <img
          src={hiraalLogoImg}
          alt="HIRAAL logo"
          width={size}
          height={size}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover select-none"
        />
      ) : (
        <HiraalLogoMark size={Math.round(size * 0.72)} />
      )}
    </div>
  );
}

export function SomaliStarIcon({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.4L14.85 8.55L21.55 9.38L16.62 14.02L17.9 20.68L12 17.42L6.1 20.68L7.38 14.02L2.45 9.38L9.15 8.55L12 2.4Z" />
    </svg>
  );
}

export function AuroraBackground() {
  return null;
}

export function ShinyButton({
  label,
  onClick,
  icon,
  showArrow = true,
  disabled = false,
}: {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  showArrow?: boolean;
  disabled?: boolean;
}) {
  const { tr, rtl } = useApp();
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="w-full h-[56px] rounded-2xl flex items-center justify-center gap-2.5 cursor-pointer transition-all disabled:opacity-60 border border-[#FFE58F]/50 bg-gradient-to-r from-[#F5C542] via-[#FFD86B] to-[#F59E0B] hover:brightness-105 active:scale-[0.985] shadow-[0_10px_28px_rgba(245,197,66,0.28)]"
    >
      <span className="flex items-center justify-center gap-2 text-[#071029] font-head font-extrabold text-[17px]">
        {icon ?? <Play className="w-4 h-4 fill-[#071029] text-[#071029]" />}
        <span>{tr(label)}</span>
        {showArrow && (rtl ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />)}
      </span>
    </button>
  );
}

export function AccentTitle({ label }: { label: string }) {
  const { tr } = useApp();
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="w-1 h-5 rounded-full shrink-0"
        style={{ background: "linear-gradient(180deg, #FFD86B 0%, #FF9F5B 100%)" }}
      />
      <h2 className="font-head font-bold text-[17px] leading-snug">{tr(label)}</h2>
    </div>
  );
}

export function AccentTitleLight({ label }: { label: string }) {
  const { tr } = useApp();
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="w-1 h-5 rounded-full shrink-0"
        style={{ background: "linear-gradient(180deg, #FFD86B 0%, #FF9F5B 100%)" }}
      />
      <h2 className="font-head font-bold text-[16px] text-white leading-snug">{tr(label)}</h2>
    </div>
  );
}

export function FacultyIcon({ faculty, size = 28 }: { faculty: Faculty; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className="shrink-0"
    >
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        dangerouslySetInnerHTML={{ __html: faculty.icon }}
      />
    </svg>
  );
}

export function FacultyBanner({
  faculty,
  height,
  badge,
  label = false,
  float = false,
  floatDelay = 0,
}: {
  faculty: Faculty;
  height: number;
  badge?: string;
  label?: boolean;
  float?: boolean;
  floatDelay?: number;
}) {
  const hex = argbToHex(faculty.color);
  const dark = darkenHex(hex, 0.5);
  const circleSize = Math.round(height * 0.52);

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{
        height,
        background: `linear-gradient(135deg, ${hex} 0%, ${dark} 100%)`,
      }}
    >
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: height * 1.2,
          height: height * 1.2,
          right: -height * 0.3,
          top: -height * 0.45,
          border: "14px solid rgba(255,255,255,0.10)",
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: height * 1.0,
          height: height * 1.0,
          left: -height * 0.25,
          bottom: -height * 0.6,
          border: "14px solid rgba(255,255,255,0.10)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`flex items-center justify-center rounded-full ${float ? "animate-float" : ""}`}
          style={{
            width: circleSize,
            height: circleSize,
            background: "rgba(255,255,255,0.14)",
            border: "1.4px solid rgba(255,255,255,0.40)",
            boxShadow: "0 0 12px rgba(255,255,255,0.18)",
            animationDelay: float ? `${floatDelay}ms` : undefined,
          }}
        >
          <FacultyIcon faculty={faculty} size={Math.round(circleSize * 0.55)} />
        </div>
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.54) 100%)",
        }}
      />
      {badge && (
        <div className="absolute left-3 top-3 px-2.5 py-1 rounded-md bg-black/45 text-white font-bold text-[12.5px]">
          {badge}
        </div>
      )}
      {label && (
        <div className="absolute left-3 bottom-2.5 text-white font-bold text-[14px] drop-shadow">
          {faculty.short}
        </div>
      )}
    </div>
  );
}

export function CountUp({
  value,
  ms = 1400,
  className = "",
  style,
}: {
  value: number;
  ms?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { animationsOn } = useApp();
  const [display, setDisplay] = useState(animationsOn ? 0 : value);

  useEffect(() => {
    if (!animationsOn) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms, animationsOn]);

  return (
    <span className={className} style={style}>
      {display}%
    </span>
  );
}

export function ProgressRing({
  percent,
  color,
  size = 68,
  stroke = 6,
  track = "rgba(148,163,184,0.28)",
  gradientId,
  children,
}: {
  percent: number;
  color: string;
  size?: number;
  stroke?: number;
  track?: string;
  gradientId?: string;
  children?: React.ReactNode;
}) {
  const { animationsOn } = useApp();
  const [val, setVal] = useState(animationsOn ? 0 : percent);

  useEffect(() => {
    if (!animationsOn) {
      setVal(percent);
      return;
    }
    const t = requestAnimationFrame(() => setVal(percent));
    return () => cancelAnimationFrame(t);
  }, [percent, animationsOn]);

  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(100, Math.max(0, val)) / 100);

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {gradientId && (
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE28F" />
              <stop offset="50%" stopColor="#FFC93C" />
              <stop offset="100%" stopColor="#FF9F5B" />
            </linearGradient>
          </defs>
        )}
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={gradientId ? `url(#${gradientId})` : color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: animationsOn ? "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)" : "none" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function Stars({ value, size = 18 }: { value: number; size?: number }) {
  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const full = value >= i - 0.25;
        const half = !full && value >= i - 0.75;
        return (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={
              full
                ? "text-[#FFB703] fill-[#FFB703]"
                : half
                  ? "text-[#FFB703] fill-[#FFB703]/50"
                  : "text-[#FFB703]/45"
            }
          />
        );
      })}
    </div>
  );
}

export function ProBadge({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md font-head font-black tracking-wider text-[#050A1E] bg-[#FFC93C] ${
        small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      }`}
    >
      <LockOpen className={small ? "w-2.5 h-2.5" : "w-3.5 h-3.5"} />
      <span>UNLOCK+</span>
    </span>
  );
}

export function ConfettiBurst({ accent = "#7C5CFF" }: { accent?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };
    resize();

    const colors = ["#FFD86B", "#FFFFFF", "#7C5CFF", "#4C6EF5", "#FF7A90", "#3DDC97", accent];
    const particles = Array.from({ length: 150 }, () => {
      const ang = -Math.PI * (0.08 + Math.random() * 0.84);
      const speed = 0.35 + Math.random() * 0.75;
      return {
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        size: 7 + Math.random() * 8,
        rot: Math.random() * 6,
        spin: (Math.random() - 0.5) * 14,
        delay: Math.random() * 0.35,
        shape: Math.floor(Math.random() * 4),
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    let raf = 0;
    const start = performance.now();
    const totalMs = 4400;

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const ox = w / 2;
      const oy = h * 0.4;

      for (const p of particles) {
        const tau = t - p.delay;
        if (tau < 0 || tau > 3.8) continue;
        const x = ox + p.vx * w * tau * 0.9;
        const y = oy + p.vy * h * tau * 0.9 + 0.5 * 1.25 * h * tau * tau * 0.55;
        const alpha = Math.min(1, Math.max(0, 3.8 - tau));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.translate(x, y);
        ctx.rotate(p.rot + p.spin * tau);
        if (p.shape === 0) {
          ctx.fillRect(-p.size / 2, -(p.size * 0.55) / 2, p.size, p.size * 0.55);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-(p.size * 0.32) / 2, -(p.size * 1.1) / 2, p.size * 0.32, p.size * 1.1);
        }
        ctx.restore();
      }
      if (now - start < totalMs) {
        raf = requestAnimationFrame(draw);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [accent]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 w-full h-full" />;
}

export function Footer() {
  const { tr } = useApp();
  return (
    <footer className="py-5 px-6 text-center text-xs opacity-65">
      © 2026 HIRAAL · {appOwner}. {tr("Xuquuqda oo dhan waa dhowran tahay.")}
    </footer>
  );
}
