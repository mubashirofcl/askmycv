const MetricCard = ({ label, value, suffix = "" }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-2xl font-extrabold text-slate-900">
        {value}
        {suffix}
      </p>
    </div>
  );
};

const EvaluationSummary = ({ summary }) => {
  if (!summary) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      <MetricCard
        label="Accuracy"
        value={summary.accuracy}
        suffix="%"
      />

      <MetricCard
        label="Retrieval"
        value={summary.retrievalAccuracy}
        suffix="%"
      />

      <MetricCard
        label="Avg Tokens"
        value={summary.averageTokens}
      />

      <MetricCard
        label="Avg Latency"
        value={(summary.averageLatencyMs / 1000).toFixed(2)}
        suffix="s"
      />
    </div>
  );
};

export default EvaluationSummary;