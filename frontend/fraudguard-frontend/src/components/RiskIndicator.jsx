import { useEffect, useState } from "react";

export const RISK_STYLES = {
  Low: { text: "text-emerald-300", badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300", bar: "bg-emerald-400" },
  Medium: { text: "text-amber-300", badge: "border-amber-400/30 bg-amber-400/10 text-amber-300", bar: "bg-amber-400" },
  High: { text: "text-red-300", badge: "border-red-400/30 bg-red-400/10 text-red-300", bar: "bg-red-400" },
};

export function RiskBadge({ level }) {
  const s = RISK_STYLES[level] || RISK_STYLES.Medium;
  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold ${s.badge}`}>{level} risk</span>;
}

// Animated bar filled to the API's fraud_probability; bar colour follows the API's risk_level.
export default function RiskIndicator({ probability, level }) {
  const [width, setWidth] = useState(0);
  const pct = Math.min(100, Math.max(0, probability * 100));
  const s = RISK_STYLES[level] || RISK_STYLES.Medium;

  useEffect(() => {
    const id = requestAnimationFrame(() => setWidth(pct));
    return () => cancelAnimationFrame(id);
  }, [pct]);

  return (
    <div>
      <div className="flex items-end justify-between">
        <span className="text-sm text-slate-400">Fraud probability</span>
        <span className={`text-3xl font-semibold tabular-nums ${s.text}`}>{pct.toFixed(2)}%</span>
      </div>
      <div
        className="mt-3 h-3 overflow-hidden rounded-full bg-navy-900"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Number(pct.toFixed(2))}
        aria-label="Fraud probability"
      >
        <div className={`h-full rounded-full ${s.bar} transition-[width] duration-1000 ease-out`} style={{ width: `${width}%` }} />
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-slate-500">
        <span>0%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
