import { useState, useEffect } from "react";
import { Home, MessageSquare, Info, FileText, FlaskConical } from "lucide-react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import RightSidebar from "./components/RightSidebar";
import ChatWindow from "./components/ChatWindow";
import ResumeModal from "./components/ResumeModal";

import EvaluationDashboard from "./components/evaluation/EvaluationDashboard";

import { askQuestion, fetchProfile } from "./services/api";

function App() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    role: "",
    experience: "",
    location: "",
    education: "",
    bio: "",
    email: "",
    githubUrl: "",
    linkedinUrl: "",
    resumeFileName: "resume.pdf",
    initials: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await fetchProfile();
        if (data && data.name) {
          setProfile(data);
        }
      } catch (err) {
        console.error("Failed to load user profile from database:", err);
      }
    };
    loadProfile();
  }, []);

  const sendQuestion = async (value) => {
    const trimmedQuestion = value.trim();

    if (!trimmedQuestion || loading) {
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: trimmedQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await askQuestion(trimmedQuestion);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.answer,
          sources: response.sources || [],
          typed: false,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I couldn't process your question right now. Please try again.",
          sources: [],
          typed: false,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(question);
  };

  const handleQuickPrompt = (prompt) => {
    setActiveTab("chat");
    sendQuestion(prompt);
    setSidebarOpen(false);
  };

  const handleNewChat = () => {
    setMessages([]);
    setQuestion("");
    setActiveTab("chat");
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen flex-col bg-slate-50 text-slate-900 overflow-hidden font-sans">
      <Header
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onNewChat={handleNewChat}
        onOpenResume={() => setResumeOpen(true)}
      />

      <div className="relative flex flex-1 overflow-hidden">
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden transition-opacity"
          />
        )}

        <div
          className={`fixed inset-y-0 left-0 z-50 w-80 bg-white transform transition-transform duration-250 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          <Sidebar
            onNewChat={handleNewChat}
            onSelectQuestion={handleQuickPrompt}
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setSidebarOpen(false);
            }}
            onClose={() => setSidebarOpen(false)}
            profile={profile}
          />
        </div>

        <main className="flex-1 overflow-hidden flex flex-col relative">
          {activeTab === "home" && (
            <div className="h-full overflow-y-auto p-4 sm:p-6 bg-slate-50/50 flex flex-col justify-center items-center text-center">
              <div className="max-w-xl space-y-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700">
                  <span>✨ Interactive AI Candidate Portfolio</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Welcome to AskMyCV
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  An AI assistant grounded strictly in candidate CV vector
                  chunks. Ask questions about technical skills, project
                  architectures, work experience, and educational background.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-2.5">
                  <button
                    onClick={() => setActiveTab("chat")}
                    className="rounded-xl bg-theme-gradient bg-theme-gradient-hover px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-950/25 active:scale-95 transition cursor-pointer"
                  >
                    Start Chatting
                  </button>
                  <button
                    onClick={() => setResumeOpen(true)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 active:scale-95 transition cursor-pointer"
                  >
                    View Resume PDF
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "about" && (
            <div className="h-full overflow-y-auto p-4 sm:p-6 bg-slate-50/50 flex flex-col justify-center items-center text-center">
              <div className="max-w-xl space-y-4 text-left bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  About RAG Architecture
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  AskMyCV implements a clean{" "}
                  <strong>Retrieval-Augmented Generation (RAG)</strong>{" "}
                  pipeline:
                </p>
                <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-disc pl-5 leading-relaxed">
                  <li>
                    <strong>PDF Text Extraction:</strong> Parses raw text from{" "}
                    <code className="bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-mono">
                      resume.pdf
                    </code>
                    .
                  </li>
                  <li>
                    <strong>Section-Aware Chunking:</strong> Splits text into 10
                    structural topic and project chunks.
                  </li>
                  <li>
                    <strong>Local Embeddings:</strong> Generates 384-dimensional
                    dense vectors using{" "}
                    <code className="bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-mono">
                      Xenova/all-MiniLM-L6-v2
                    </code>
                    .
                  </li>
                  <li>
                    <strong>MongoDB Vector Search:</strong> Cosine similarity
                    retrieval on{" "}
                    <code className="bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-mono">
                      knowledge_vector_index
                    </code>
                    .
                  </li>
                  <li>
                    <strong>Groq LLM Generation:</strong> Grounded responses
                    using{" "}
                    <code className="bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-mono">
                      openai/gpt-oss-120b
                    </code>
                    .
                  </li>
                </ul>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab("chat")}
                    className="rounded-xl bg-theme-gradient bg-theme-gradient-hover px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-950/25 active:scale-95 transition cursor-pointer"
                  >
                    Back to Chat
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "chat" && (
            <ChatWindow
              messages={messages}
              question={question}
              setQuestion={setQuestion}
              onSubmit={handleSubmit}
              onQuickPrompt={handleQuickPrompt}
              loading={loading}
              profile={profile}
            />
          )}

          {activeTab === "evaluation" && (
            <EvaluationDashboard />
          )}

          
        </main>

        <div className="hidden lg:block w-96 shrink-0">
          <RightSidebar profile={profile} />
        </div>
      </div>

      <nav className="flex lg:hidden items-center justify-around bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1 px-1 z-30 shadow-md h-12 shrink-0">
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[9px] font-semibold transition ${
            activeTab === "home"
              ? "text-purple-700 bg-purple-50"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <Home size={16} />
          <span>Home</span>
        </button>

        <button
          onClick={() => setActiveTab("chat")}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[9px] font-semibold transition ${
            activeTab === "chat"
              ? "text-purple-700 bg-purple-50"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <MessageSquare size={16} />
          <span>Chat</span>
        </button>

        <button
          onClick={() => setActiveTab("evaluation")}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[9px] font-semibold transition ${
            activeTab === "evaluation"
              ? "text-purple-700 bg-purple-50"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <FlaskConical size={16} />
          <span>Eval</span>
        </button>

        <button
          onClick={() => setActiveTab("about")}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[9px] font-semibold transition ${
            activeTab === "about"
              ? "text-purple-700 bg-purple-50"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <Info size={16} />
          <span>About</span>
        </button>

        <button
          onClick={() => setResumeOpen(true)}
          className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[9px] font-semibold text-slate-500 hover:text-purple-700 transition"
        >
          <FileText size={16} />
          <span>CV</span>
        </button>
      </nav>

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profile={profile}
      />
    </div>
  );
}

export default App;
