# AskMyCV — AI-Powered Portfolio & Resume Assistant 🚀

> **A production-grade, full-stack Retrieval-Augmented Generation (RAG) web application enabling recruiters, hiring managers, and developers to interactively query a candidate's professional resume with real-time vector search, grounded LLM synthesis, and an integrated Evaluation Lab.**

[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Express 5](https://img.shields.io/badge/Express-5.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-Vector_Search-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/products/platform/atlas-vector-search)
[![Groq Cloud](https://img.shields.io/badge/Groq_Cloud-gpt--oss--120b-F05032?logo=groq&logoColor=white)](https://groq.com/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.3-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## 📌 Overview

**AskMyCV** transforms static candidate resumes (`resume.pdf`) into an interactive, conversational AI assistant. Instead of manually skimming multi-page PDF documents to find specific skills, database architectures, or project experience, recruiters can ask natural language questions and receive accurate, context-grounded answers backed by explicit source citations.

Unlike generic commercial AI chatbots that lack access to private candidate data and often hallucinate false credentials, **AskMyCV** retrieves verified vector chunks from the candidate's actual resume at query time. If a topic or skill is not present in the CV, the system gracefully declines to answer.

Furthermore, AskMyCV includes an **Evaluation Lab & Benchmark Suite**—an automated test harness that executes ground-truth verification across vector retrieval accuracy and LLM response correctness, recording system performance metrics directly to MongoDB Atlas.

---

## ✨ Key Features

- 📄 **PDF Extraction & Cleaning**: Parses raw stream text from [`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/knowledge/resume.pdf) and normalizes formatting using `pdf-parse`.
- 🧩 **Section-Aware Chunking**: Organizes resume text into 10 structured, section-aligned chunks (`SUMMARY`, `SKILLS`, `PROJECTS`, `EXPERIENCE`, `EDUCATION`).
- 🧠 **Local Transformer Vector Embeddings**: Generates dense 384-dimensional Float32 embeddings locally in Node.js memory using `@huggingface/transformers` (`Xenova/all-MiniLM-L6-v2`) without external embedding API costs.
- 🔍 **MongoDB Atlas Vector Search**: Executes sub-second cosine similarity searches on `knowledge_vector_index` to retrieve top candidate chunks.
- 🎯 **Relevance Score Filtering**: Filters out weak vector matches with similarity scores below `0.60`.
- ⚡ **Groq Cloud LLM Inference**: Synthesizes grounded answers using `openai/gpt-oss-120b` with low latency.
- 🏷️ **Source Attribution Cards**: Displays interactive visual cards showing source section name, project tag, and cosine match score (`%`).
- 🧪 **Evaluation Lab & Automated Benchmark Suite**: Runs 10 ground truth test cases to evaluate Retrieval Pass Rate %, Generation Pass Rate %, Overall Pass Rate %, Latency, and Categorical Failure Modes.
- 💾 **Persisted Evaluation History**: Stores test run records, versioned prompt metrics, and failure diagnostics in MongoDB Atlas [`evaluations`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/evaluation.model.js) collection.
- ⚖️ **Direct vs. RAG Comparison**: Compares unaugmented LLM generation vs. context-grounded RAG query precision.
- 👤 **Dynamic Candidate Profile Sync**: Automatically extracts candidate contact info, role, experience, education, bio, and social links directly from the PDF into MongoDB Atlas [`profiles`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/profile.model.js).
- 📱 **Responsive Glassmorphism UI**: 3-column desktop view, collapsible mobile sidebar drawer, and a 5-item mobile bottom navigation bar (`Home`, `Chat`, `Eval`, `About`, `CV`).

---

## 🏗️ System Architecture

```text
                         ASKMYCV
                            │
             ┌──────────────┴──────────────┐
             │                             │
             ▼                             ▼
        Recruiter Chat               Evaluation Lab
             │                             │
             ▼                             ▼
          /chat                    Ground Truth Tests
             │                             │
             ▼                             ▼
            RAG                       Test Runner
             │                             │
       ┌─────┴─────┐              ┌───────┴────────┐
       ▼           ▼              ▼                ▼
   Retrieval    Generation    Retrieval Test    Answer Test
       │           │              │                │
       └─────┬─────┘              └────────┬───────┘
             │                             │
             ▼                             ▼
          Answer                    Evaluation Result
                                           │
                              ┌────────────┼────────────┐
                              ▼            ▼            ▼
                           Correct      Context      Generation
                                         Failure       Failure
                                           │
                                           ▼
                                    Metrics Dashboard
```

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React `19.2`
- **Build Tool**: Vite `8.2`
- **Styling**: Tailwind CSS `v4.3` via `@tailwindcss/vite`
- **Icons**: Lucide React `1.33` (`FlaskConical`, `Home`, `MessageSquare`, `Info`, `FileText`, etc.)
- **HTTP Client**: Axios `1.19`

### Backend
- **Runtime**: Node.js `v25.2`
- **Framework**: Express.js `5.2`
- **Database / ODM**: Mongoose `9.9` & MongoDB Atlas Cloud
- **Vector Search**: MongoDB Atlas Vector Search (`384` dimensions, cosine similarity)
- **Local Embeddings**: `@huggingface/transformers` `4.2` (`Xenova/all-MiniLM-L6-v2`)
- **LLM Engine**: Groq Cloud SDK `1.5` (`openai/gpt-oss-120b`)
- **PDF Parser**: `pdf-parse` `2.4`

---

## 📂 Directory Structure

```text
askmycv/
├── client/                         # React 19 Frontend (Vite)
│   ├── src/
│   │   ├── components/             # UI Components
│   │   │   ├── evaluation/         # Evaluation Lab Components
│   │   │   │   ├── EvaluationDashboard.jsx # Evaluation Hub, Metrics & Filterable Table
│   │   │   │   ├── MetricCard.jsx          # KPI Metric Highlight Badges
│   │   │   │   └── TestCaseRow.jsx         # Test Case Detail Accordion Row
│   │   │   ├── Header.jsx          # Top Navigation Bar & Mobile Drawer Toggle
│   │   │   ├── Sidebar.jsx         # Left Navigation Sidebar (Home, Chat, Evaluation, About)
│   │   │   ├── RightSidebar.jsx    # Right Info Sidebar (About & Candidate Quick Info)
│   │   │   ├── ChatWindow.jsx      # Center Chat Thread & Floating Input Field
│   │   │   ├── Message.jsx         # Message Cards with Markdown & 1-Click Copy
│   │   │   ├── SourceCitation.jsx  # Source Attribution Cards (% Match Scores)
│   │   │   ├── ResumeModal.jsx     # Interactive PDF Preview Modal
│   │   │   ├── QuickPrompts.jsx    # Recruiter Quick Question Chips
│   │   │   └── TypingIndicator.jsx # Animated Bounce Loading Dots
│   │   ├── services/
│   │   │   └── api.js              # Axios API Dispatcher Service (Chat, Profile, Evaluation)
│   │   ├── App.jsx                 # Main Application Layout & Tab Navigation Engine
│   │   └── index.css               # Tailwind CSS Configuration
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Express.js 5 Backend API
│   ├── src/
│   │   ├── config/                 # DB & Groq SDK Client Connection Specs
│   │   ├── controllers/            # Route Controllers (Chat, Profile, Evaluation, Ingestion)
│   │   ├── evaluation/             # Ground Truth Test Suite & Benchmark Specs
│   │   │   └── testCases.js        # 10 Ground Truth Question-Answer-Source Pairs
│   │   ├── models/                 # Mongoose Schemas (Knowledge, Profile, Evaluation)
│   │   │   ├── knowledge.model.js  # Vector & Chunk Storage Schema
│   │   │   ├── profile.model.js    # Candidate Profile Details Schema
│   │   │   └── evaluation.model.js # Test Run Results & Metrics History Schema
│   │   ├── prompts/                # Strict RAG System Prompt Builder Template
│   │   ├── routes/                 # Express API Route Handlers
│   │   ├── services/               # RAG, Embedding, Evaluation, Ingestion & Retrieval Services
│   │   │   ├── evaluation.service.js # Benchmark Test Runner Engine & Analytics
│   │   │   ├── rag.service.js      # Main RAG Pipeline Orchestrator
│   │   │   └── retrieval.service.js# MongoDB Atlas Vector Search Engine
│   │   ├── utils/                  # Section Chunker & Relevance Filter
│   │   ├── knowledge/              # Candidate Resume PDF File (resume.pdf)
│   │   └── app.js                  # Express Application Middleware Configuration
│   ├── .env                        # Server Environment Variables
│   ├── package.json
│   └── server.js                   # Express Server Entry Point (Port 5000)
│
├── docs/
│   └── ASKMYCV_PROJECT_REPORT.md   # Complete Technical Architecture Report
└── README.md                       # Main Project Documentation Overview
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed / set up:
- **Node.js**: `v18+` (Tested on `v25.2.1`)
- **npm**: `v10+`
- **MongoDB Atlas Account**: A MongoDB Atlas cluster with Vector Search enabled.
- **Groq API Key**: A free API key from [Groq Console](https://console.groq.com/).

---

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/askmycv.git
   cd askmycv
   ```

2. **Setup Server**:
   ```bash
   cd server
   npm install
   ```

3. **Configure Server Environment Variables**:
   Create a `.env` file inside the `server/` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/askmycv?retryWrites=true&w=majority
   GROQ_API_KEY=gsk_your_groq_api_key_here
   ```

4. **Setup Client**:
   ```bash
   cd ../client
   npm install
   ```

5. **Configure Client Environment Variables**:
   Create a `.env` file inside the `client/` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

---

### Running the Application

1. **Start the Backend Server (Terminal 1)**:
   ```bash
   cd server
   npm run dev
   ```
   *The Express server will start on `http://localhost:5000`.*

2. **Ingest the Resume (One-Time Execution)**:
   You can trigger PDF parsing, section chunking, profile sync, and vector indexing by running:
   ```bash
   curl -X POST http://localhost:5000/api/knowledge/ingest
   ```

3. **Start the Frontend Client (Terminal 2)**:
   ```bash
   cd client
   npm run dev
   ```
   *Open `http://localhost:5173` in your browser to access AskMyCV.*

---

## 📡 API Reference Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chat` | Executes RAG pipeline and returns context-grounded answer with source cards. |
| `GET` | `/api/profile` | Returns dynamic candidate profile extracted from `resume.pdf`. |
| `GET` | `/api/resume/file` | Serves binary stream of candidate `resume.pdf` for inline browser viewing. |
| `POST` | `/api/knowledge/ingest` | Parses `resume.pdf`, updates candidate profile, embeds 384-d vectors, and indexes in MongoDB. |
| `POST` | `/api/retrieval/test` | Tests raw vector search similarity scores without invoking the LLM. |
| `POST` | `/api/evaluation/compare` | Runs side-by-side comparison of unaugmented direct prompting vs. RAG query. |
| `GET` | `/api/evaluation/test-cases` | Returns the ground-truth test suite specification. |
| `POST` | `/api/evaluation/run` | Triggers test runner to execute evaluation suite and save results to DB. |
| `GET` | `/api/evaluation/results` | Fetches the latest evaluation run details, metrics, and itemized test results. |
| `GET` | `/api/evaluation/summary` | Fetches historical evaluation metrics across all test runs. |

---

## 🧪 Evaluation Lab & Benchmark Suite

The **Evaluation Lab** tab in the client interface provides full visibility into RAG pipeline performance:

1. **Ground Truth Test Suite**: Includes 10 curated test cases across key skill domains, project architectures, candidate background, and out-of-scope edge cases.
2. **Dual Verification Pipeline**:
   - **Retrieval Test**: Checks if the target vector section/project chunk is successfully returned in vector search results.
   - **Answer Test**: Evaluates whether the LLM answer matches ground-truth facts or correctly declines unlisted topics.
3. **Failure Diagnostics**: Categorizes test run failures into:
   - `Correct`: Retrieval and Generation both succeeded.
   - `Context Failure`: Retrieval failed to fetch required context chunks.
   - `Generation Failure`: Context was retrieved, but LLM failed to synthesize expected ground-truth answer.
4. **MongoDB Atlas Persistence**: Automatically records evaluation metrics (`overallScore`, `retrievalScore`, `generationScore`, `averageLatencyMs`) and individual test case outcomes for continuous prompt tuning.

---

## 🔬 Benchmark Comparison: Direct Prompting vs. RAG

Try sending a query to `POST /api/evaluation/compare`:

```json
// POST /api/evaluation/compare
{
  "question": "What database was used in NEXTZEN?"
}
```

**Response**:
```json
{
  "question": "What database was used in NEXTZEN?",
  "withoutContext": "The NEXTZEN platform's back-end data store was built on PostgreSQL...",
  "withContext": "The NEXTZEN project uses MongoDB as its database.",
  "sources": [
    {
      "type": "project",
      "section": "Project: NEXTZEN",
      "project": "NEXTZEN",
      "score": 0.6933
    }
  ]
}
```

*Notice how unaugmented LLM generation hallucinates PostgreSQL, whereas AskMyCV RAG correctly answers MongoDB grounded in the retrieved chunk!*

---

## 📚 Complete Project Report

For a complete deep-dive into the technical design, Mongoose schemas, vector pipeline details, evaluation metrics, and component lifecycles, refer to the full report:
👉 [`docs/ASKMYCV_PROJECT_REPORT.md`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/docs/ASKMYCV_PROJECT_REPORT.md)

---

## 📄 License

This project is open-source and available under the [ISC License](LICENSE).
