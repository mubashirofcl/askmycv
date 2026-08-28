# AskMyCV — AI-Powered Portfolio & CV Assistant
## Complete Technical Project & System Architecture Report

---

# 1. Project Overview

### Project Name
**AskMyCV — AI-Powered Portfolio / CV Assistant**

### Purpose
AskMyCV is a production-grade, full-stack Retrieval-Augmented Generation (RAG) web application that enables recruiters, hiring managers, and prospective employers to interactively query a candidate's professional resume ([`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/knowledge/resume.pdf)) using natural language, while providing engineering teams with a built-in **Evaluation Lab & Automated Benchmark Harness** to continuously measure RAG pipeline accuracy.

### Problem Being Solved
Static resume documents (PDFs or Word documents) require recruiters to manually scroll, skim, and search through text to identify relevant candidate skills, project architectures, database selections, or work history. Traditional keyword searches frequently fail when recruiters ask conceptual or natural language questions such as:
- *"What database did the candidate use in their e-commerce platform?"*
- *"What experience does the candidate have with full-stack MERN development and microservices?"*

Furthermore, standard commercial AI chatbots do not possess access to a private candidate's resume and will either fabricate (hallucinate) qualifications or decline to answer.

### Target Users
1. **Recruiters & Talent Acquisition Specialists**: Accelerate candidate screening by posing direct natural language questions regarding candidate experience, skill proficiency, and background.
2. **Hiring Managers & Technical Interviewers**: Audit concrete project architectures, technical stacks, and past roles prior to technical interview rounds.
3. **Software Developers & Job Candidates**: Showcase resume details, technical depth, and modern AI engineering capabilities through an interactive, state-of-the-art AI assistant interface.
4. **AI Engineers & Evaluators**: Quantify and benchmark RAG performance across vector retrieval, LLM generation, latency, and prompt engineering iterations.

### Key Value Proposition for Recruiters
Rather than skimming a multi-page document line-by-line, recruiters receive instant, context-grounded responses accompanied by **Retrieved Source Cards** indicating the exact resume section or project module that provided the evidence.

### Core Architecture Concept
Instead of passing the entire resume to a Large Language Model (LLM) on every request—which incurs high token costs and risks context overflow—AskMyCV retrieves target resume chunks dynamically at query time. It vectorizes the developer's resume into 384-dimensional dense vector embeddings stored in **MongoDB Atlas Vector Search**. When a user submits a question, AskMyCV retrieves the top semantically relevant chunks and injects them as verified context into **Groq's `openai/gpt-oss-120b` LLM**.

### Distinction From Generic Chatbots
Standard chatbots rely exclusively on pre-trained parametric memory. AskMyCV utilizes private candidate data retrieved at query time where answers are strictly grounded in retrieved resume vectors. If a skill or topic is absent from the candidate's CV, the system gracefully declines to answer rather than inventing false credentials.

---

# 2. Project Objectives

1. **Interactive Resume Querying**: Enable recruiters to ask free-form natural language questions regarding candidate skills, work history, projects, certifications, and educational credentials.
2. **Semantic Vector Retrieval**: Execute sub-second similarity searches over section-aware resume chunks using 384-dimensional vector embeddings.
3. **Grounded Answer Synthesis**: Leverage Groq's high-speed LLM inference engine (`openai/gpt-oss-120b`) to synthesize clear, accurate answers based strictly on retrieved CV context.
4. **Hallucination Prevention**: Enforce strict system prompt guardrails and relevance scoring to prevent the model from generating unverified claims.
5. **Dynamic Candidate Profile Synchronization**: Automatically extract candidate contact details, professional role, location, summary, education, and social links directly from [`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/knowledge/resume.pdf) during ingestion and sync them into MongoDB Atlas [`profiles`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/profile.model.js).
6. **Transparent Source Attribution**: Provide interactive visual cards displaying chunk metadata (`type`, `section`, `project`, `similarity score %`) beneath assistant answers.
7. **Automated RAG Evaluation & Benchmarking**: Provide an Evaluation Lab featuring 10 ground-truth test cases to evaluate Retrieval Pass Rate %, Generation Pass Rate %, Overall Pass Rate %, Latency, and Categorical Failure Modes.
8. **Persisted Evaluation Performance Storage**: Store evaluation runs, versioned prompt metrics, and individual test diagnostics in MongoDB Atlas [`evaluations`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/evaluation.model.js) collection.
9. **Production-Ready Reference Architecture**: Serve as an exemplary end-to-end RAG architecture following the complete lifecycle: *Extract → Chunk → Embed → Index → Query → Retrieve → Filter → Prompt → Generate → Evaluate*.

---

# 3. Core Features

The following table details the actual implemented features across the AskMyCV codebase:

| Feature | Description | Implementation File(s) |
| :--- | :--- | :--- |
| **PDF Text Extraction** | Parses raw stream text from candidate [`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/knowledge/resume.pdf) using `pdf-parse` and normalizes whitespace and line breaks. | [`server/src/services/pdf.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/services/pdf.service.js) |
| **Section-Aware Chunking** | Splits resume text into 10 distinct, logically structured topic and project chunks based on CV section headers (`PROFESSIONAL SUMMARY`, `TECHNICAL SKILLS`, `PROJECTS`, `EXPERIENCE`, `EDUCATION`). | [`server/src/utils/chunker.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/utils/chunker.js) |
| **In-Memory Embedding Generation** | Generates dense 384-dimensional Float32 vector embeddings locally in Node.js process memory using `@huggingface/transformers` and `Xenova/all-MiniLM-L6-v2`. | [`server/src/services/embedding.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/services/embedding.service.js) |
| **MongoDB Vector Storage** | Persists text chunks, 384-d vectors, section names, project labels, and source metadata into MongoDB Atlas [`knowledges`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/knowledge.model.js) collection. | [`server/src/models/knowledge.model.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/knowledge.model.js), [`server/src/services/ingestion.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/services/ingestion.service.js) |
| **Dynamic Profile Extraction & Sync** | Automatically extracts candidate name, title, experience, location, education, contact info, bio, and social links from resume text and syncs into MongoDB [`profiles`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/profile.model.js). | [`server/src/models/profile.model.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/profile.model.js), [`server/src/services/profile.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/services/profile.service.js) |
| **Vector Search Pipeline** | Executes `$vectorSearch` aggregation queries on `knowledge_vector_index` using cosine similarity (`numCandidates: 50`, `limit: 5`). | [`server/src/services/retrieval.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/services/retrieval.service.js) |
| **Relevance Score Thresholding** | Filters out weak candidate vector matches with similarity scores below `0.60` to mitigate noise. | [`server/src/utils/relevance.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/utils/relevance.js) |
| **Grounded Prompt Construction** | Formats retrieved chunks into a structured prompt enforcing strict negative constraints (*Answer ONLY from context*). | [`server/src/prompts/rag.prompt.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/prompts/rag.prompt.js) |
| **Groq Cloud LLM Inference** | Dispatches augmented prompt to Groq SDK using `openai/gpt-oss-120b` with `reasoning_effort: "low"`. | [`server/src/services/llm.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/services/llm.service.js) |
| **Evaluation Suite & Test Runner** | Automated benchmark test harness running 10 ground truth test cases to evaluate Retrieval, Generation, Latency, and Failure Modes. | [`server/src/services/evaluation.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/services/evaluation.service.js), [`server/src/evaluation/testCases.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/evaluation/testCases.js) |
| **Persisted Evaluation Runs** | Stores evaluation metrics (`overallScore`, `retrievalScore`, `generationScore`, `averageLatencyMs`) and test logs in MongoDB Atlas `evaluations`. | [`server/src/models/evaluation.model.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/models/evaluation.model.js) |
| **Evaluation Dashboard UI** | Interactive frontend lab tab featuring score gauges, KPI cards, filterable test table, expandable detail drawer, and historical logs. | [`client/src/components/evaluation/EvaluationDashboard.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/components/evaluation/EvaluationDashboard.jsx) |
| **Direct vs RAG Benchmark** | Executes side-by-side comparative execution of ungrounded direct LLM prompt vs. RAG-retrieved prompt. | [`server/src/controllers/evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/evaluation.controller.js) |
| **Modern 3-Column Glass Dashboard** | Responsive dashboard featuring `w-80` Left Navigation Sidebar, center Chat Window, and `w-96` Right Info Sidebar with glassmorphism styling. | [`client/src/App.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/App.jsx), [`client/src/components/Sidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/components/Sidebar.jsx), [`client/src/components/RightSidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/components/RightSidebar.jsx) |
| **Mobile Drawer & 5-Item Nav Bar** | Mobile drawer overlay with close button (`X`) and fixed bottom navigation bar (`Home`, `Chat`, `Eval`, `About`, `CV`) for responsive support. | [`client/src/App.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/App.jsx), [`client/src/components/Header.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/components/Header.jsx) |
| **Retrieved Source Cards** | Visual source attribution badge cards displaying chunk category (`Project`, `Section`) and cosine match score (`%`). | [`client/src/components/SourceCitation.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/components/SourceCitation.jsx) |

---

# 4. Technology Stack

| Layer | Technology / Library | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend UI** | React | `^19.2.8` | Component-based interactive user interface framework |
| **Frontend Build Tool** | Vite | `^8.2.0` | Ultra-fast build tool and development server |
| **Frontend Styling** | Tailwind CSS | `^4.3.3` | Utility-first CSS framework integrated via `@tailwindcss/vite` |
| **HTTP Client** | Axios | `^1.19.0` | Promise-based HTTP client for frontend API communication |
| **Icon Library** | Lucide React | `^1.33.0` | Modern vector UI icons (`FlaskConical`, `Bot`, `User`, `Sparkles`, `CheckCircle2`, `FileText`, `ShieldCheck`, etc.) |
| **Backend Runtime** | Node.js | `v25.2.1` | Asynchronous JavaScript backend runtime environment |
| **Backend Framework** | Express.js | `^5.2.1` | High-performance Web API framework for routing and middleware |
| **CORS Middleware** | CORS | `^2.8.6` | Enables cross-origin resource sharing between client and server |
| **Environment Config** | dotenv | `^17.4.2` | Manages environment variables securely from `.env` files |
| **MongoDB ODM** | Mongoose | `^9.9.3` | Object Data Modeling library for database operations |
| **Database** | MongoDB Atlas | Cloud | Multi-cloud database hosting `knowledges`, `profiles`, and `evaluations` collections |
| **Vector Search** | Atlas Vector Search | Cloud | Cosine similarity vector search index (`knowledge_vector_index`) |
| **Local Vector Embeddings** | `@huggingface/transformers` | `^4.2.0` | In-process ONNX transformer runtime for embedding generation |
| **Embedding Model** | `Xenova/all-MiniLM-L6-v2` | ONNX | 384-dimensional dense feature extraction transformer model |
| **Inference API Engine** | Groq Cloud SDK (`groq-sdk`) | `^1.5.0` | Dispatches RAG prompts to ultra-fast Groq LPU inference hardware |
| **LLM Model** | `openai/gpt-oss-120b` | API | Synthesizes grounded natural language responses |
| **PDF Processing** | `pdf-parse` | `^2.4.5` | Extracts raw stream text from candidate PDF resume files |
| **Development Utility** | `nodemon` | `^3.1.14` | Hot-reloading development server utility for Node.js |

---

# 5. Complete System Architecture

AskMyCV implements a dual-pillar system architecture splitting interactive recruiter chat queries from automated ground-truth evaluation benchmarking:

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

# 6. Frontend Architecture & Page Flow

### Page Views & View Lifecycle

AskMyCV is engineered as a single-page application (SPA) featuring responsive tab-based view switching (`home`, `chat`, `evaluation`, `about`), stateful chat thread persistence, dynamic user profile hydration, and modal overlays.

```text
                   +-------------------------------------------------------+
                   |                      App.jsx                          |
                   |     (Loads Profile from GET /api/profile on mount)   |
                   +-------------------------------------------------------+
                                               |
         +-------------+-----------+-----------+-----------+-------------------------+
         |             |                       |           |                         |
         v             v                       v           v                         v
 +---------------+ +---------------+ +-------------------+ +---------------+ +-------------------+
 |   Home View   | |   Chat View   | |  Evaluation Lab   | |  About View   | |  Resume Modal     |
 | (Landing Hero)| | (Main RAG UI) | |(Metrics & Bench)  | | (RAG Pipeline)| | (Live PDF Viewer) |
 +---------------+ +---------------+ +-------------------+ +---------------+ +-------------------+
```

#### Page 1: Chat View (`activeTab === "chat"`)
- Primary RAG conversational interface.
- Features: center scroll viewport, welcome card, prompt chips, markdown rendering, 1-click copy, source attribution cards, floating input form.

#### Page 2: Evaluation Lab (`activeTab === "evaluation"`)
- Interactive benchmark lab dashboard ([`EvaluationDashboard.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/client/src/components/evaluation/EvaluationDashboard.jsx)).
- Features: Overall Pass Rate gauge, metric KPI highlight cards, filterable test table (`All`, `Pass`, `Fail`, `Retrieval Failure`, `Generation Failure`), expandable test detail drawer, trigger run button, and historical test run log.

#### Page 3: Home View (`activeTab === "home"`)
- Welcome hero card introducing AskMyCV with quick CTAs (*Start Chatting*, *View Resume PDF*).

#### Page 4: About View (`activeTab === "about"`)
- Educational system overview explaining PDF extraction, section chunking, vector search, and Groq LLM inference.

#### Page 5: Mobile Drawer & Navigation Bar
- Collapsible sidebar drawer for mobile devices.
- Fixed 5-item mobile bottom navigation bar (`Home`, `Chat`, `Eval`, `About`, `CV`) with tight spacing and `FlaskConical` icon.

---

# 7. Backend Architecture

### Directory Tree & Module Map

```text
server/
├── src/
│   ├── config/
│   │   ├── db.js                   # Mongoose MongoDB connection lifecycle
│   │   └── groq.js                 # Groq Cloud SDK client instance initialization
│   ├── controllers/
│   │   ├── chat.controller.js      # Handles POST /api/chat requests
│   │   ├── evaluation.controller.js# Handles evaluation endpoints (compare, run, results, summary)
│   │   ├── ingestion.controller.js # Handles POST /api/knowledge/ingest requests
│   │   ├── profile.controller.js   # Handles GET /api/profile requests
│   │   └── retrieval.controller.js # Handles POST /api/retrieval/test requests
│   ├── evaluation/
│   │   └── testCases.js            # 10 Ground Truth Question-Answer-Source Pairs
│   ├── models/
│   │   ├── evaluation.model.js     # Mongoose schema for test run metrics & failure logs
│   │   ├── knowledge.model.js      # Mongoose schema for vectors & text chunks
│   │   └── profile.model.js        # Mongoose schema for candidate profile details
│   ├── prompts/
│   │   └── rag.prompt.js           # Strict RAG system prompt builder template
│   ├── routes/
│   │   ├── chat.routes.js          # Route definition for /api/chat
│   │   ├── evaluation.routes.js    # Route definitions for /api/evaluation/*
│   │   ├── ingestion.routes.js     # Route definition for /api/knowledge
│   │   ├── profile.routes.js       # Route definition for /api/profile
│   │   └── retrieval.routes.js     # Route definition for /api/retrieval
│   ├── services/
│   │   ├── direct.service.js       # Direct LLM generation without context
│   │   ├── embedding.service.js    # HuggingFace transformers feature extraction
│   │   ├── evaluation.service.js   # Automated test runner engine & metric analytics
│   │   ├── ingestion.service.js    # Resume PDF parsing & MongoDB vector storage
│   │   ├── llm.service.js          # Groq LLM inference invocation wrapper
│   │   ├── pdf.service.js          # pdf-parse text extraction & cleaning
│   │   ├── profile.service.js      # Rule-based resume parser & Profile syncer
│   │   ├── rag.service.js          # Main RAG pipeline orchestrator
│   │   └── retrieval.service.js    # MongoDB Atlas Vector Search query engine
│   ├── utils/
│   │   ├── chunker.js              # Section-aware resume chunking engine
│   │   └── relevance.js            # Cosine similarity score filtering (0.60)
│   ├── knowledge/
│   │   └── resume.pdf              # Candidate reference resume PDF file
│   └── app.js                      # Express application setup & middleware
├── .env                            # Environment configuration file
├── package.json                    # Dependencies & server script manifests
└── server.js                       # Express HTTP server entry point (port 5000)
```

---

# 8. API Documentation

### Complete API Endpoints Specification

#### 1. RAG Chat Endpoint
- **URL**: `POST /api/chat`
- **Controller**: [`chat.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/chat.controller.js)
- **Request Payload**: `{ "question": "What technologies were used in NEXTZEN?" }`
- **Response Payload**: Contains `answer` string and `sources` attribution array.

#### 2. Candidate Profile Endpoint
- **URL**: `GET /api/profile`
- **Controller**: [`profile.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/profile.controller.js)
- **Response Payload**: Candidate name, role, experience, location, education, contact info, bio, and social URLs.

#### 3. Ground Truth Test Cases Endpoint
- **URL**: `GET /api/evaluation/test-cases`
- **Controller**: [`evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/evaluation.controller.js)
- **Response Payload**: Returns array of 10 ground-truth test case definitions.

#### 4. Trigger Evaluation Run Endpoint
- **URL**: `POST /api/evaluation/run`
- **Controller**: [`evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/evaluation.controller.js)
- **Request Body**: `{ "promptVersion": "v1", "maxCompletionTokens": 1000 }`
- **Description**: Executes ground-truth benchmark suite, calculates metrics, saves run to MongoDB, and returns itemized results.

#### 5. Latest Evaluation Results Endpoint
- **URL**: `GET /api/evaluation/results`
- **Controller**: [`evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/evaluation.controller.js)
- **Description**: Returns latest persisted evaluation run record from MongoDB Atlas.

#### 6. Historical Evaluation Summary Endpoint
- **URL**: `GET /api/evaluation/summary`
- **Controller**: [`evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/evaluation.controller.js)
- **Description**: Returns historical benchmark metrics across past evaluation runs.

#### 7. Direct vs. RAG Evaluation Comparison Endpoint
- **URL**: `POST /api/evaluation/compare`
- **Controller**: [`evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%204/askmycv/server/src/controllers/evaluation.controller.js)
- **Request Payload**: `{ "question": "What database was used in NEXTZEN?" }`
- **Response Payload**: Compares unaugmented direct LLM output vs context-grounded RAG answer.

---

# 9. Evaluation Lab & RAG Benchmark Framework

The **Evaluation Lab** provides a scientific, data-driven methodology for measuring RAG pipeline quality:

### 1. Ground Truth Test Dataset (`testCases.js`)
Contains 10 curated test cases across 5 categories:
- **Technical Skills**: Broad skill listings and stack verification.
- **Project Architecture**: Specific database, framework, and feature queries.
- **Work History**: Experience duration, company details, and responsibilities.
- **Educational Credentials**: Academic degree, university, and certifications.
- **Out-of-Scope Guardrail Testing**: Unlisted technologies (e.g. Kubernetes, Rust) ensuring strict refusal.

### 2. Dual Verification Engine (`evaluation.service.js`)
For each test case, the runner evaluates two independent axes:
1. **Retrieval Verification**: Checks if the required target resume section/project chunk is returned in vector search results.
2. **Generation Verification**: Checks if the LLM answer matches expected factual keywords or correctly declines out-of-scope topics.

### 3. Categorical Failure Modes
Test outcomes are grouped into three distinct classifications:
- **`Correct`**: Both Retrieval and Generation passed.
- **`Context Failure`**: Retrieval failed to return required resume vector chunks.
- **`Generation Failure`**: Context was retrieved, but LLM failed to produce expected factual answer.

### 4. Metrics & Performance Aggregation
For each test run, the engine computes:
- **Overall Pass Rate %**: `(Passed Cases / Total Cases) * 100`
- **Retrieval Success Rate %**: `(Successful Retrievals / Total Cases) * 100`
- **Generation Success Rate %**: `(Successful Generations / Total Cases) * 100`
- **Average Latency**: Mean end-to-end execution time in milliseconds across all test cases.

---

# 10. Verification & Summary

AskMyCV presents a comprehensive, production-grade reference implementation of a Retrieval-Augmented Generation (RAG) system built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Express 5**, **MongoDB Atlas Vector Search**, in-memory HuggingFace transformer embeddings (**`Xenova/all-MiniLM-L6-v2`**, 384 dimensions), **Groq Cloud `openai/gpt-oss-120b` LLM inference**, and an **Evaluation Lab & Automated Benchmark Suite**.

By combining section-aware resume chunking, cosine relevance filtering (`0.60`), dynamic candidate profile extraction, strict system prompt guardrails, and automated ground-truth benchmarking, AskMyCV provides recruiters with fast, verified, context-grounded answers backed by explicit source attribution and continuous engineering observability.
