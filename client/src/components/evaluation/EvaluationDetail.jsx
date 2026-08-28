const EvaluationDetail = ({
  result,
  onClose,
}) => {
  if (!result) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
              Evaluation Detail
            </p>

            <h2 className="mt-1 text-lg font-extrabold text-slate-900">
              {result.testCaseId}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg px-3 py-2 text-sm font-bold text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5 p-5">
          <section>
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Question
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-800">
              {result.question}
            </p>
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Expected Answer
              </p>

              <p className="mt-2 text-sm font-semibold text-slate-800">
                {result.expectedAnswer ||
                  "Information should not be claimed"}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Actual Answer
              </p>

              <p className="mt-2 text-sm font-semibold text-slate-800">
                {result.actualAnswer}
              </p>
            </section>
          </div>

          <section className="rounded-2xl border border-slate-200 p-4">
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Source Validation
            </p>

            <div className="mt-3">
              <p className="text-xs text-slate-500">
                Expected:
              </p>

              <p className="text-sm font-bold text-slate-800">
                {result.expectedSource || "No source expected"}
              </p>

              <p className="mt-3 text-xs text-slate-500">
                Retrieved:
              </p>

              <div className="mt-2 space-y-2">
                {result.actualSources?.length ? (
                  result.actualSources.map((source, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-slate-50 p-3"
                    >
                      <p className="text-xs font-bold text-slate-800">
                        {source.section ||
                          source.project ||
                          "General"}
                      </p>

                      <p className="mt-1 text-[11px] text-slate-500">
                        Score:{" "}
                        {(
                          (source.score || 0) * 100
                        ).toFixed(2)}
                        %
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">
                    No sources retrieved.
                  </p>
                )}
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-400">
                Retrieval
              </p>

              <p className="mt-1 text-sm font-bold">
                {result.retrievalPassed
                  ? "PASS"
                  : "FAIL"}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-400">
                Answer
              </p>

              <p className="mt-1 text-sm font-bold">
                {result.answerPassed
                  ? "PASS"
                  : "FAIL"}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-400">
                Tokens
              </p>

              <p className="mt-1 text-sm font-bold">
                {result.totalTokens || 0}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-400">
                Latency
              </p>

              <p className="mt-1 text-sm font-bold">
                {(
                  (result.latencyMs || 0) / 1000
                ).toFixed(2)}
                s
              </p>
            </div>
          </div>

          <section>
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Failure Classification
            </p>

            <div className="mt-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-extrabold capitalize text-slate-800">
                {(result.classification || "")
                  .replace("_", " ")}
              </p>

              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {result.classification ===
                  "context_failure" &&
                  "The expected CV source was not retrieved. Investigate chunking, embeddings, vector search, or relevance filtering."}

                {result.classification ===
                  "generation_failure" &&
                  "The relevant CV context was retrieved, but the generated answer did not satisfy the expected answer. Investigate the prompt or generation behavior."}

                {result.classification ===
                  "logic_failure" &&
                  "The evaluation could not establish a retrieval or generation success. Investigate the application flow."}

                {result.classification ===
                  "passed" &&
                  "The expected source and expected answer conditions were satisfied."}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default EvaluationDetail;