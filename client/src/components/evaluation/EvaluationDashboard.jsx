import { useEffect, useState } from "react";
import {
  Play,
  RefreshCw,
  FlaskConical,
} from "lucide-react";

import {
  runEvaluation,
  fetchEvaluationResults,
  fetchEvaluationSummary,
} from "../../services/api";

import EvaluationSummary from "./EvaluationSummary";
import EvaluationTable from "./EvaluationTable";
import EvaluationDetail from "./EvaluationDetail";

const EvaluationDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [results, setResults] = useState([]);
  const [selectedResult, setSelectedResult] =
    useState(null);

  const [promptVersion, setPromptVersion] =
    useState("v1");

  const [running, setRunning] = useState(false);

  const [lastRun, setLastRun] = useState(null);

  const loadData = async () => {
    try {
      const [summaryResponse, resultsResponse] =
        await Promise.all([
          fetchEvaluationSummary(),
          fetchEvaluationResults(),
        ]);

      setSummary(summaryResponse.summary);
      setResults(resultsResponse.results || []);
    } catch (error) {
      console.error(
        "Failed to load evaluation data:",
        error
      );
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRun = async () => {
    if (running) {
      return;
    }

    try {
      setRunning(true);

      const response = await runEvaluation({
        promptVersion,
        maxCompletionTokens: 1000,
      });

      setLastRun(response);

      await loadData();
    } catch (error) {
      console.error(
        "Evaluation run failed:",
        error
      );
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50/60 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                <FlaskConical size={18} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  AI Evaluation Lab
                </p>

                <h1 className="text-xl font-extrabold text-slate-900">
                  Test & Improve AskMyCV
                </h1>
              </div>
            </div>

            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-500">
              Evaluate retrieval accuracy, answer correctness,
              failure points, token usage and latency using a
              fixed ground-truth test suite.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <select
              value={promptVersion}
              onChange={(e) =>
                setPromptVersion(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-blue-400"
            >
              <option value="v1">
                Prompt V1
              </option>

              <option value="v2">
                Prompt V2
              </option>

              <option value="v3">
                Prompt V3
              </option>
            </select>

            <button
              onClick={loadData}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw size={14} />
              Refresh
            </button>

            <button
              onClick={handleRun}
              disabled={running}
              className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Play size={14} />

              {running
                ? "Running..."
                : "Run Evaluation"}
            </button>
          </div>
        </div>

        <EvaluationSummary summary={summary} />

        {lastRun && (
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-xs font-bold text-blue-800">
              Latest Evaluation
            </p>

            <p className="mt-1 text-xs text-blue-700">
              Prompt {lastRun.promptVersion} ·{" "}
              {lastRun.passed}/{lastRun.total} tests passed ·
              Accuracy {lastRun.accuracy}%
            </p>
          </div>
        )}

        {summary?.failures && (
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-amber-100 bg-white p-4">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Context Failures
              </p>

              <p className="mt-1 text-xl font-extrabold text-amber-600">
                {summary.failures.context}
              </p>
            </div>

            <div className="rounded-2xl border border-red-100 bg-white p-4">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Generation Failures
              </p>

              <p className="mt-1 text-xl font-extrabold text-red-600">
                {summary.failures.generation}
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-4">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Logic Failures
              </p>

              <p className="mt-1 text-xl font-extrabold text-purple-600">
                {summary.failures.logic}
              </p>
            </div>
          </div>
        )}

        <div>
          <div className="mb-3">
            <h2 className="text-sm font-extrabold text-slate-900">
              Test Results
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Click a test to inspect retrieval and generation
              behavior.
            </p>
          </div>

          <EvaluationTable
            results={results}
            onSelect={setSelectedResult}
          />
        </div>
      </div>

      <EvaluationDetail
        result={selectedResult}
        onClose={() => setSelectedResult(null)}
      />
    </div>
  );
};

export default EvaluationDashboard;