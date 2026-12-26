import { useState } from "react";
import { Loader2, AlertCircle, ScanSearch } from "lucide-react";
import { FIELD_OPTIONS, FIELD_META } from "../constants.js";

const MAX_AMOUNT = 10000000;

function Field({ id, error, children }) {
  const meta = FIELD_META[id];
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-200">{meta.label}</label>
      {children}
      {error ? (
        <p id={`${id}-msg`} className="mt-1.5 text-xs text-red-300" role="alert">{error}</p>
      ) : (
        <p id={`${id}-msg`} className="mt-1.5 text-xs text-slate-500">{meta.help}</p>
      )}
    </div>
  );
}

export default function TransactionForm({ onSubmit, loading, apiError }) {
  const [values, setValues] = useState({
    amount_usd: "",
    merchant_category: "",
    card_type: "",
    channel: "",
    auth_method: "",
    device_type: "",
  });
  const [errors, setErrors] = useState({});

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  function validate() {
    const next = {};
    const amount = Number(values.amount_usd);
    if (values.amount_usd.trim() === "" || !Number.isFinite(amount)) next.amount_usd = "Enter a valid amount.";
    else if (amount <= 0) next.amount_usd = "Amount must be greater than 0.";
    else if (amount > MAX_AMOUNT) next.amount_usd = `Amount must not exceed ${MAX_AMOUNT.toLocaleString("en-US")}.`;
    Object.keys(FIELD_OPTIONS).forEach((k) => {
      if (!values[k]) next[k] = `Select a ${FIELD_META[k].label.toLowerCase()}.`;
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (loading || !validate()) return;
    onSubmit({
      amount_usd: Number(values.amount_usd),
      merchant_category: values.merchant_category,
      card_type: values.card_type,
      channel: values.channel,
      auth_method: values.auth_method,
      device_type: values.device_type,
    });
  }

  const cls = (k) => `field ${errors[k] ? "field-error" : ""}`;
  const aria = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": `${k}-msg` });

  return (
    <form onSubmit={handleSubmit} noValidate className="card mx-auto max-w-3xl p-6 sm:p-8">
      {apiError && (
        <div className="mb-6 flex gap-3 rounded-lg border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200" role="alert">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{apiError}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="amount_usd" error={errors.amount_usd}>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-500">$</span>
              <input
                id="amount_usd"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                placeholder="250.50"
                value={values.amount_usd}
                onChange={set("amount_usd")}
                className={`${cls("amount_usd")} pl-7`}
                {...aria("amount_usd")}
              />
            </div>
          </Field>
        </div>

        {Object.entries(FIELD_OPTIONS).map(([key, options]) => (
          <Field key={key} id={key} error={errors[key]}>
            <select id={key} value={values[key]} onChange={set(key)} className={cls(key)} {...aria(key)}>
              <option value="" disabled>Select…</option>
              {options.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-xs text-slate-500">Only these six fields are sent. The backend generates the other 18 model features.</p>
        <button type="submit" disabled={loading} className="btn-primary shrink-0">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <ScanSearch size={16} />}
          {loading ? "Analyzing…" : "Analyze transaction"}
        </button>
      </div>
    </form>
  );
}
