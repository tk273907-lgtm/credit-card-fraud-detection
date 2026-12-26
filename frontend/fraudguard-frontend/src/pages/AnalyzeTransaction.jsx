import { useState } from "react";
import TransactionForm from "../components/TransactionForm.jsx";
import PredictionResult from "../components/PredictionResult.jsx";
import { predictTransaction } from "../services/api.js";

export default function AnalyzeTransaction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [payload, setPayload] = useState(null);
  const [result, setResult] = useState(null);

  async function handleSubmit(data) {
    setLoading(true);
    setError("");
    try {
      const res = await predictTransaction(data);
      setPayload(data);
      setResult(res);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
    setPayload(null);
    setError("");
  }

  if (result && payload) return <PredictionResult result={result} payload={payload} onReset={reset} />;

  return (
    <div>
      <div className="mx-auto mb-6 max-w-3xl">
        <h2 className="text-2xl font-semibold text-white">Analyze a transaction</h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Enter the six transaction details below. The model returns a fraud probability and a risk level.
        </p>
      </div>
      <TransactionForm onSubmit={handleSubmit} loading={loading} apiError={error} />
    </div>
  );
}
