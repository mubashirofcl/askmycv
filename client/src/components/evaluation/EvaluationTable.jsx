const statusStyles = {
  passed: "bg-emerald-50 text-emerald-700",
  context_failure: "bg-amber-50 text-amber-700",
  generation_failure: "bg-red-50 text-red-700",
  logic_failure: "bg-purple-50 text-purple-700",
};

const EvaluationTable = ({
  results,
  onSelect,
}) => {
  if (!results?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="text-sm font-semibold text-slate-700">
          No evaluation results yet.
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Run the evaluation suite to see results.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-[11px] font-bold uppercase text-slate-500">
                ID
              </th>

              <th className="px-4 py-3 text-[11px] font-bold uppercase text-slate-500">
                Question
              </th>

              <th className="px-4 py-3 text-[11px] font-bold uppercase text-slate-500">
                Retrieval
              </th>

              <th className="px-4 py-3 text-[11px] font-bold uppercase text-slate-500">
                Answer
              </th>

              <th className="px-4 py-3 text-[11px] font-bold uppercase text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {results.map((result) => {
              const status =
                result.classification || "logic_failure";

              return (
                <tr
                  key={result._id || result.testCaseId}
                  onClick={() => onSelect(result)}
                  className="cursor-pointer border-b border-slate-100 transition hover:bg-slate-50"
                >
                  <td className="px-4 py-3 text-xs font-bold text-slate-700">
                    {result.testCaseId}
                  </td>

                  <td className="max-w-[320px] px-4 py-3 text-xs text-slate-700">
                    {result.question}
                  </td>

                  <td className="px-4 py-3">
                    {result.retrievalPassed ? (
                      <span className="font-bold text-emerald-600">
                        ✓
                      </span>
                    ) : (
                      <span className="font-bold text-red-600">
                        ✕
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    {result.answerPassed ? (
                      <span className="font-bold text-emerald-600">
                        ✓
                      </span>
                    ) : (
                      <span className="font-bold text-red-600">
                        ✕
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        statusStyles[status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {status.replace("_", " ")}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EvaluationTable;