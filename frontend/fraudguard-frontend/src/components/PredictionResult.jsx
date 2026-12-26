import { ShieldAlert, CheckCircle2, RotateCcw, Info } from "lucide-react";
import RiskIndicator, { RiskBadge } from "./RiskIndicator.jsx";
import { FIELD_META } from "../constants.js";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function PredictionResult({ result, payload, onReset }) {
  const isFraud = result.prediction === 1;
  const tone = isFraud
    ? { box: "border-red-400/30 bg-red-500/10", icon: "text-red-300", Icon: ShieldAlert }
    : { box: "border-emerald-400/30 bg-emerald-500/10", icon: "text-emerald-300", Icon: CheckCircle2 };

  const summary = [
    ["amount_usd", usd.format(payload.amount_usd)],
    ["merchant_category", payload.merchant_category],
    ["card_type", payload.card_type],
    ["channel", payload.channel],
    ["auth_method", payload.auth_method],
    ["device_type", payload.device_type],
  ];

  return (
    <div className="result-in mx-auto max-w-3xl space-y-5">
      <section className={`flex flex-wrap items-center gap-4 rounded-xl border p-6 ${tone.box}`}>
        <tone.Icon size={40} className={tone.icon} />
        <div className="flex-1">
          <p className="text-sm text-slate-400">Model prediction</p>
          <h2 className={`text-3xl font-semibold ${tone.icon}`}>{result.prediction_label}</h2>
        </div>
        <RiskBadge level={result.risk_level} />
      </section>

      <section className="card p-6">
        <RiskIndicator probability={result.fraud_probability} level={result.risk_level} />
      </section>

      <section className="card p-6">
        <h3 className="text-sm font-semibold text-white">Transaction summary</h3>
        <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {summary.map(([key, value]) => (
            <div key={key} className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2">
              <dt className="text-sm text-slate-400">{FIELD_META[key].label}</dt>
              <dd className="text-sm font-medium text-slate-100">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="flex gap-2.5 rounded-lg border border-white/[0.07] bg-navy-900/60 p-4 text-xs leading-relaxed text-slate-400">
        <Info size={16} className="mt-0.5 shrink-0 text-slate-500" />
        This result comes from a machine-learning demonstration model. Eighteen of its 24 input features use simulated values, so it is
        not a verified banking decision and must not be used to approve or block real transactions.
      </p>

      <button onClick={onReset} className="btn-primary">
        <RotateCcw size={16} />
        Analyze another transaction
      </button>
    </div>
  );
}
