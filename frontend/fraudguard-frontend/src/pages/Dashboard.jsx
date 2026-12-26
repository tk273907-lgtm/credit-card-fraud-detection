import { ArrowRight, FileInput, Wand2, TreePine, Gauge } from "lucide-react";

const STEPS = [
  { icon: FileInput, title: "You enter 6 fields", text: "Amount, merchant category, card type, channel, authentication method and device." },
  { icon: Wand2, title: "Backend adds 18 features", text: "The FastAPI feature builder completes the 24-feature input using simulated demo values." },
  { icon: TreePine, title: "Random Forest predicts", text: "A trained scikit-learn pipeline classifies the transaction as Fraud or Non-Fraud." },
  { icon: Gauge, title: "You get a risk reading", text: "Fraud probability and a Low, Medium or High risk level come back from the API." },
];

const MODEL_FACTS = [
  ["Algorithm", "Random Forest classifier"],
  ["Framework", "scikit-learn pipeline (.pkl)"],
  ["Model features", "24 (6 provided, 18 generated)"],
  ["Serving", "FastAPI"],
];

export default function Dashboard({ onNavigate }) {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="card p-7 sm:p-10">
        <p className="text-sm text-cyan-300">Welcome to FraudGuard</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          Check a card transaction for fraud risk
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
          FraudGuard is a demonstration app that sends transaction details to a trained machine-learning model and shows the fraud
          probability it returns. It is built with React, FastAPI and scikit-learn.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button onClick={() => onNavigate("analyze")} className="btn-primary">
            Analyze transaction <ArrowRight size={16} />
          </button>
          <button onClick={() => onNavigate("about")} className="btn-secondary">About the model</button>
        </div>
      </section>

      <section>
        <h3 className="mb-4 text-sm font-semibold text-white">How detection works</h3>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="card relative p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-300">
                <Icon size={18} />
              </span>
              <h4 className="mt-4 text-sm font-semibold text-white">{title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{text}</p>
              {i < STEPS.length - 1 && <ArrowRight size={14} className="absolute -right-3 top-1/2 hidden text-slate-600 lg:block" />}
            </li>
          ))}
        </ol>
      </section>

      <section className="card p-6">
        <h3 className="text-sm font-semibold text-white">Model information</h3>
        <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {MODEL_FACTS.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2">
              <dt className="text-sm text-slate-400">{k}</dt>
              <dd className="text-sm font-medium text-slate-100">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
