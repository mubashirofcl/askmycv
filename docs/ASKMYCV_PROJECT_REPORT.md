# AskMyCV — AI-Powered Portfolio & CV Assistant
## Complete Technical Project & System Architecture Report

---

# 1. Project Overview

### Project Name
**AskMyCV — AI-Powered Portfolio / CV Assistant**

### Purpose
AskMyCV is a production-grade, full-stack Retrieval-Augmented Generation (RAG) web application that enables recruiters, hiring managers, and prospective employers to interactively query a candidate's professional resume ([`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/knowledge/resume.pdf)) using natural language. 

### Problem Being Solved
Static resume documents (PDFs or Word documents) require recruiters to manually scroll, skim, and search through text to identify relevant candidate skills, project architectures, database selections, or work history. Traditional keyword searches frequently fail when recruiters ask conceptual or natural language questions such as:
- *"What database did the candidate use in their e-commerce platform?"*
- *"What experience does the candidate have with full-stack MERN development and microservices?"*

Furthermore, standard commercial AI chatbots do not possess access to a private candidate's resume and will either fabricate (hallucinate) qualifications or decline to answer.

### Target Users
1. **Recruiters & Talent Acquisition Specialists**: Accelerate candidate screening by posing direct natural language questions regarding candidate experience, skill proficiency, and background.
2. **Hiring Managers & Technical Interviewers**: Audit concrete project architectures, technical stacks, and past roles prior to technical interview rounds.
3. **Software Developers & Job Candidates**: Showcase resume details, technical depth, and modern AI engineering capabilities through an interactive, state-of-the-art AI assistant interface.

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
5. **Dynamic Candidate Profile Synchronization**: Automatically extract candidate contact details, professional role, location, summary, education, and social links directly from [`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/knowledge/resume.pdf) during ingestion and sync them into MongoDB Atlas [`profiles`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/models/profile.model.js).
6. **Transparent Source Attribution**: Provide interactive visual cards displaying chunk metadata (`type`, `section`, `project`, `similarity score %`) beneath assistant answers.
7. **Direct vs. RAG Comparative Evaluation**: Provide a dedicated evaluation endpoint ([`POST /api/evaluation/compare`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/evaluation.controller.js)) demonstrating the difference between unaugmented LLM generation and context-grounded RAG retrieval.
8. **Production-Ready Reference Architecture**: Serve as an exemplary end-to-end RAG architecture following the complete lifecycle: *Extract → Chunk → Embed → Index → Query → Retrieve → Filter → Prompt → Generate*.

---

# 3. Core Features

The following table details the actual implemented features across the AskMyCV codebase:

| Feature | Description | Implementation File(s) |
| :--- | :--- | :--- |
| **PDF Text Extraction** | Parses raw stream text from candidate [`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/knowledge/resume.pdf) using `pdf-parse` and normalizes whitespace and line breaks. | [`server/src/services/pdf.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/pdf.service.js) |
| **Section-Aware Chunking** | Splits resume text into 10 distinct, logically structured topic and project chunks based on CV section headers (`PROFESSIONAL SUMMARY`, `TECHNICAL SKILLS`, `PROJECTS`, `EXPERIENCE`, `EDUCATION`). | [`server/src/utils/chunker.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/utils/chunker.js) |
| **In-Memory Embedding Generation** | Generates dense 384-dimensional Float32 vector embeddings locally in Node.js process memory using `@huggingface/transformers` and `Xenova/all-MiniLM-L6-v2`. | [`server/src/services/embedding.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/embedding.service.js) |
| **MongoDB Vector Storage** | Persists text chunks, 384-d vectors, section names, project labels, and source metadata into MongoDB Atlas [`knowledges`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/models/knowledge.model.js) collection. | [`server/src/models/knowledge.model.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/models/knowledge.model.js), [`server/src/services/ingestion.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/ingestion.service.js) |
| **Dynamic Profile Extraction & Sync** | Automatically extracts candidate name, title, experience, location, education, contact info, bio, and social links from resume text and syncs into MongoDB [`profiles`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/models/profile.model.js). | [`server/src/models/profile.model.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/models/profile.model.js), [`server/src/services/profile.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/profile.service.js) |
| **Vector Search Pipeline** | Executes `$vectorSearch` aggregation queries on `knowledge_vector_index` using cosine similarity (`numCandidates: 50`, `limit: 5`). | [`server/src/services/retrieval.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/retrieval.service.js) |
| **Relevance Score Thresholding** | Filters out weak candidate vector matches with similarity scores below `0.60` to mitigate noise. | [`server/src/utils/relevance.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/utils/relevance.js) |
| **Grounded Prompt Construction** | Formats retrieved chunks into a structured prompt enforcing strict negative constraints (*Answer ONLY from context*). | [`server/src/prompts/rag.prompt.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/prompts/rag.prompt.js) |
| **Groq Cloud LLM Inference** | Dispatches augmented prompt to Groq SDK using `openai/gpt-oss-120b` with `reasoning_effort: "low"`. | [`server/src/services/llm.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/llm.service.js) |
| **Direct vs RAG Benchmark** | Executes side-by-side comparative execution of ungrounded direct LLM prompt vs. RAG-retrieved prompt. | [`server/src/controllers/evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/evaluation.controller.js) |
| **Modern 3-Column Glass Dashboard** | Responsive dashboard featuring `w-80` Left Navigation Sidebar, center Chat Window, and `w-96` Right Info Sidebar with glassmorphism styling. | [`client/src/App.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/App.jsx), [`client/src/components/Sidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Sidebar.jsx), [`client/src/components/RightSidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/RightSidebar.jsx) |
| **Mobile Drawer & Bottom Nav Bar** | Mobile drawer overlay with close button (`X`) and fixed bottom navigation bar (`Home`, `Chat`, `About`, `CV`) for responsive layout support. | [`client/src/App.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/App.jsx), [`client/src/components/Header.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Header.jsx) |
| **Interactive Suggested Prompts** | Recruiter prompt shortcut chips ("Technical Skills", "Projects", "Tech Stack", "NEXTZEN App"). | [`client/src/components/QuickPrompts.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/QuickPrompts.jsx), [`client/src/components/Sidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Sidebar.jsx) |
| **Retrieved Source Cards** | Visual source attribution badge cards displaying chunk category (`Project`, `Section`) and cosine match score (`%`). | [`client/src/components/SourceCitation.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/SourceCitation.jsx) |
| **UX Enhancements** | Smooth auto-scrolling chat container, 1-click answer copy button with visual checkmark feedback, animated bounce typing indicator, and responsive PDF viewer modal. | [`client/src/components/Message.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Message.jsx), [`client/src/components/ResumeModal.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/ResumeModal.jsx) |

---

# 4. Technology Stack

| Layer | Technology / Library | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend UI** | React | `^19.2.8` | Component-based interactive user interface framework |
| **Frontend Build Tool** | Vite | `^8.2.0` | Ultra-fast build tool and development server |
| **Frontend Styling** | Tailwind CSS | `^4.3.3` | Utility-first CSS framework integrated via `@tailwindcss/vite` |
| **HTTP Client** | Axios | `^1.19.0` | Promise-based HTTP client for frontend API communication |
| **Icon Library** | Lucide React | `^1.33.0` | Modern vector UI icons (`Bot`, `User`, `Sparkles`, `CheckCircle2`, `FileText`, `ShieldCheck`, etc.) |
| **Backend Runtime** | Node.js | `v25.2.1` | Asynchronous JavaScript backend runtime environment |
| **Backend Framework** | Express.js | `^5.2.1` | High-performance Web API framework for routing and middleware |
| **CORS Middleware** | CORS | `^2.8.6` | Enables cross-origin resource sharing between client and server |
| **Environment Config** | dotenv | `^17.4.2` | Manages environment variables securely from `.env` files |
| **MongoDB ODM** | Mongoose | `^9.9.3` | Object Data Modeling library for database operations |
| **Database** | MongoDB Atlas | Cloud | Multi-cloud database hosting `knowledges` and `profiles` collections |
| **Vector Search** | Atlas Vector Search | Cloud | Cosine similarity vector search index (`knowledge_vector_index`) |
| **Local Vector Embeddings** | `@huggingface/transformers` | `^4.2.0` | In-process ONNX transformer runtime for embedding generation |
| **Embedding Model** | `Xenova/all-MiniLM-L6-v2` | ONNX | 384-dimensional dense feature extraction transformer model |
| **Inference API Engine** | Groq Cloud SDK (`groq-sdk`) | `^1.5.0` | Dispatches RAG prompts to ultra-fast Groq LPU inference hardware |
| **LLM Model** | `openai/gpt-oss-120b` | API | Synthesizes grounded natural language responses |
| **PDF Processing** | `pdf-parse` | `^2.4.5` | Extracts raw stream text from candidate PDF resume files |
| **Development Utility** | `nodemon` | `^3.1.14` | Hot-reloading development server utility for Node.js |

---

# 5. Complete System Architecture

```text
                               +-----------------------------+
                               |     Recruiter / Visitor     |
                               +-----------------------------+
                                              |
                                              v
                               +-----------------------------+
                               |  React 19 Frontend (Vite)   |
                               |  (White / Blue SaaS UI)     |
                               +-----------------------------+
                                              |
                                     HTTP POST /api/chat
                                              v
                               +-----------------------------+
                               |    Express.js 5 Backend     |
                               |      (server/src/app.js)    |
                               +-----------------------------+
                                              |
                                              v
                               +-----------------------------+
                               |         askRag()            |
                               |  (src/services/rag.service) |
                               +-----------------------------+
                                              |
                   +--------------------------+--------------------------+
                   |                                                     |
                   v                                                     v
    +------------------------------+                      +------------------------------+
    |   generateEmbedding()        |                      |  retrieveRelevantChunks()    |
    |   @huggingface/transformers  |                      |  MongoDB Atlas Vector Search |
    |   (Xenova/all-MiniLM-L6-v2)   |                      |  (knowledge_vector_index)    |
    +------------------------------+                      +------------------------------+
                   |                                                     |
                   +--------------------------+--------------------------+
                                              |
                                    384-d Vector + Top 5 Chunks
                                              v
                               +-----------------------------+
                               |   filterRelevantChunks()    |
                               |     (score >= 0.60)         |
                               +-----------------------------+
                                              |
                                              v
                               +-----------------------------+
                               |     buildRagPrompt()        |
                               | (Context + Strict Rules)    |
                               +-----------------------------+
                                              |
                                              v
                               +-----------------------------+
                               |       Groq SDK API          |
                               |   (openai/gpt-oss-120b)     |
                               +-----------------------------+
                                              |
                                              v
                               +-----------------------------+
                               | JSON Response (Answer +     |
                               | Source References) to Client|
                               +-----------------------------+
```

---

# 6. Frontend Architecture & Page Flow

### Page Views & View Lifecycle

AskMyCV is engineered as a single-page application (SPA) featuring responsive tab-based view switching, stateful chat thread persistence, dynamic user profile hydration, and modal overlays.

```text
                  +-------------------------------------------------------+
                  |                      App.jsx                          |
                  |     (Loads Profile from GET /api/profile on mount)   |
                  +-------------------------------------------------------+
                                              |
        +-------------------------+-----------+-----------+-------------------------+
        |                         |                       |                         |
        v                         v                       v                         v
+---------------+         +---------------+       +---------------+       +-------------------+
|   Home View   |         |   Chat View   |       |  About View   |       |  Resume Modal     |
| (Landing Hero)|         | (Main RAG UI) |       | (RAG Pipeline)|       | (Live PDF Viewer) |
+---------------+         +---------------+       +---------------+       +-------------------+
```

#### Page 1: Chat View (`activeTab === "chat"`)
- **Primary Interface**: The main RAG conversational dashboard.
- **Features**:
  - Center conversation viewport with automatic smooth scroll-to-bottom on new messages.
  - Candidate welcome bot card dynamically greeting candidate by name (fetched from MongoDB Atlas).
  - Empty state showcasing 2-column quick suggestion prompt buttons ([`QuickPrompts.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/QuickPrompts.jsx)).
  - Mobile horizontal scrollable quick prompt chips (`mobileQuickPills`).
  - Markdown text rendering with 1-click **Copy Answer** feedback state ([`Message.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Message.jsx)).
  - Source reference cards detailing chunk section, project name, and match score ([`SourceCitation.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/SourceCitation.jsx)).
  - Floating bottom input form with clear input (`X`) and send buttons.

#### Page 2: Home View (`activeTab === "home"`)
- **Welcome Landing Hero Card**:
  - Introduces AskMyCV as an interactive candidate portfolio platform.
  - Call-to-action buttons: **Start Chatting** (switches to Chat view) and **View Resume PDF** (opens PDF modal).

#### Page 3: About View (`activeTab === "about"`)
- **Educational System Overview Card**:
  - Highlights the 5 core RAG steps: PDF Parsing, Section-Aware Chunking, Local Transformer Embeddings, MongoDB Atlas Vector Search, and Groq LLM Inference.
  - Return button to return directly to the Chat view.

#### Page 4: Resume Preview Modal (`resumeOpen === true`)
- **Interactive Document Viewer**:
  - Renders candidate PDF inline (`/api/resume/file`).
  - Modal Controls: **Open in New Tab** (`target="_blank"`), **Download PDF** (`download`), and **Close** (`X`).
  - Responsive layout with fallback view cards for mobile browser viewports.

#### Page 5: Mobile Drawer & Navigation Bar
- **Responsive Drawer**: Hamburger trigger button opens mobile sidebar drawer ([`Sidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Sidebar.jsx)).
- **Bottom Navigation Bar**: Fixed bottom tab bar on mobile viewports (`< lg`) enabling 1-tap switching between **Home**, **Chat**, **About**, and **CV Preview**.

---

### Frontend Component Specifications

#### 1. [`Header.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Header.jsx)
- **Purpose**: Displays application logo, live `RAG Active` pulse status pill badge, mobile drawer toggle button, and `View Resume` CTA button.
- **Props**: `onToggleSidebar`, `onNewChat`, `onOpenResume`.

#### 2. [`Sidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Sidebar.jsx)
- **Purpose**: Left navigation sidebar (`w-80` / 320px width) featuring `+ New Chat` action button, view navigation links (**Home**, **Chat**, **About**), suggested questions list, AI callout card, and candidate profile avatar.
- **Props**: `onNewChat`, `onSelectQuestion`, `activeTab`, `setActiveTab`, `onClose`, `profile`.

#### 3. [`RightSidebar.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/RightSidebar.jsx)
- **Purpose**: Right informational sidebar (`w-96` / 384px width) displaying candidate info cards:
  - **About AskMyCV Card**: Highlights core capabilities (*Accurate Answers*, *Source Based*, *RAG Grounded*).
  - **My Quick Info Card**: Displays candidate attributes dynamically retrieved from MongoDB Atlas (`Name`, `Role`, `Experience`, `Location`, `Education`, `Contact`).
- **Props**: `profile`.

#### 4. [`ChatWindow.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/ChatWindow.jsx)
- **Purpose**: Center conversational hub handling message thread scrolling, empty state heroes, prompt chips, typing state indicators, and floating query inputs.
- **Props**: `messages`, `question`, `setQuestion`, `onSubmit`, `onQuickPrompt`, `loading`, `profile`.

#### 5. [`Message.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/Message.jsx)
- **Purpose**: Renders user messages right-aligned in indigo cards and assistant messages left-aligned in clean white cards with markdown formatting, 1-click **Copy Answer** action, and source citation grids.
- **Props**: `message`.

#### 6. [`SourceCitation.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/SourceCitation.jsx)
- **Purpose**: Renders responsive grid cards under assistant responses showing source section header, project tag, category badge (`Project`, `Section`), and match percentage (`89% Match`).
- **Props**: `sources`.

#### 7. [`ResumeModal.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/ResumeModal.jsx)
- **Purpose**: Interactive modal overlay rendering the candidate resume PDF ([`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/knowledge/resume.pdf)) with download and new-tab capabilities.
- **Props**: `isOpen`, `onClose`.

#### 8. [`QuickPrompts.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/QuickPrompts.jsx)
- **Purpose**: Renders candidate suggestion buttons for recruiter prompt shortcuts.
- **Props**: `onSelect`.

#### 9. [`TypingIndicator.jsx`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/components/TypingIndicator.jsx)
- **Purpose**: Renders three animated bouncing dots indicating pending backend RAG inference.

#### 10. [`api.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/client/src/services/api.js)
- **Purpose**: Axios HTTP client abstraction encapsulating backend API requests (`askQuestion`, `evaluateQuestion`, `fetchProfile`).

---

# 7. Backend Architecture

### Directory Tree & Module Map

```text
server/
├── src/
│   ├── config/
│   │   ├── db.js                   # Mongoose MongoDB Atlas connection lifecycle
│   │   └── groq.js                 # Groq Cloud SDK client instance initialization
│   ├── controllers/
│   │   ├── chat.controller.js      # Handles POST /api/chat requests
│   │   ├── evaluation.controller.js# Handles POST /api/evaluation/compare requests
│   │   ├── ingestion.controller.js # Handles POST /api/knowledge/ingest requests
│   │   ├── profile.controller.js   # Handles GET /api/profile requests
│   │   └── retrieval.controller.js # Handles POST /api/retrieval/test requests
│   ├── models/
│   │   ├── knowledge.model.js      # Mongoose schema for vectors & text chunks
│   │   └── profile.model.js        # Mongoose schema for candidate profile details
│   ├── prompts/
│   │   └── rag.prompt.js           # Strict RAG system prompt builder template
│   ├── routes/
│   │   ├── chat.routes.js          # Route definition for /api/chat
│   │   ├── evaluation.routes.js    # Route definition for /api/evaluation
│   │   ├── ingestion.routes.js     # Route definition for /api/knowledge
│   │   ├── profile.routes.js       # Route definition for /api/profile
│   │   └── retrieval.routes.js     # Route definition for /api/retrieval
│   ├── services/
│   │   ├── direct.service.js       # Direct LLM generation without context
│   │   ├── embedding.service.js    # HuggingFace transformers feature extraction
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
- **Controller**: [`chat.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/chat.controller.js)
- **Request Payload**:
  ```json
  {
    "question": "What technologies were used in NEXTZEN?"
  }
  ```
- **Response Payload**:
  ```json
  {
    "success": true,
    "answer": "The NEXTZEN project was built using React, Node.js, Express, MongoDB, and Tailwind CSS.",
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

#### 2. Candidate Profile Endpoint
- **URL**: `GET /api/profile`
- **Controller**: [`profile.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/profile.controller.js)
- **Response Payload**:
  ```json
  {
    "name": "Mubashir PP",
    "role": "MERN Stack Developer",
    "experience": "MERN Stack Developer",
    "location": "Wayanad, Kerala",
    "education": "BCA (Calicut University)",
    "bio": "Motivated MERN Stack Developer with experience in building scalable web apps...",
    "email": "mubashirofcl@gmail.com",
    "githubUrl": "https://github.com/mubashirofcl",
    "linkedinUrl": "https://linkedin.com/in/mubashirpp",
    "resumeFileName": "resume.pdf",
    "initials": "MP"
  }
  ```

#### 3. Resume PDF File Endpoint
- **URL**: `GET /api/resume/file`
- **Controller**: Embedded in [`server/src/app.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/app.js)
- **Description**: Serves raw binary stream of [`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/knowledge/resume.pdf) with headers:
  - `Content-Type: application/pdf`
  - `Content-Disposition: inline; filename=resume.pdf`

#### 4. Knowledge Ingestion Endpoint
- **URL**: `POST /api/knowledge/ingest`
- **Controller**: [`ingestion.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/ingestion.controller.js)
- **Description**: Reads [`resume.pdf`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/knowledge/resume.pdf), extracts raw text, updates candidate profile, chunks content into 10 sections, embeds 384-d vectors, and persists documents into MongoDB.

#### 5. Retrieval Score Test Endpoint
- **URL**: `POST /api/retrieval/test`
- **Controller**: [`retrieval.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/retrieval.controller.js)
- **Description**: Accepts a question, vectorizes it, queries MongoDB Atlas Vector Search, and returns raw cosine similarity scores without calling Groq LLM.

#### 6. Direct vs. RAG Evaluation Comparison Endpoint
- **URL**: `POST /api/evaluation/compare`
- **Controller**: [`evaluation.controller.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/evaluation.controller.js)
- **Request Body**: `{ "question": "What database was used in NEXTZEN?" }`
- **Response Payload**:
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

---

# 9. Resume Knowledge Ingestion Pipeline

```text
resume.pdf → pdf-parse → cleanText() → parseResumeSections() → 10 Chunks → Xenova/all-MiniLM-L6-v2 → 384-d Vectors → MongoDB askmycv.knowledges
```

---

# 10. PDF Text Extraction

- **Module**: `pdf-parse` (`^2.4.5`).
- **Implementation**: [`server/src/services/pdf.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/pdf.service.js).
- **Process**: Reads PDF buffer stream, extracts plaintext strings, and applies `cleanText()` to convert irregular line breaks, tab indents, and bullet symbols into clean, uniform text.

---

# 11. Section-Aware Chunking Strategy

Implemented in [`server/src/utils/chunker.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/utils/chunker.js) via `parseResumeSections()`. Rather than using naive character-count sliding windows—which split sentences and lose project context—AskMyCV employs structural section-aware chunking.

### 10 Structured Chunks Generated:

1. **Header & Contact Info**: Name, Role, Location, Phone, Email, GitHub, LinkedIn.
2. **PROFESSIONAL SUMMARY**: Executive background overview.
3. **TECHNICAL SKILLS**: Frontend, Backend, Databases, Tools, and Architecture list.
4. **CERTIFICATIONS**: Industry certifications and achievements.
5. **Project: BIG4 TILES & SANITARY**: E-commerce platform architecture and stack.
6. **Project: NEXTZEN**: SaaS project management platform features and tech stack.
7. **Project: AZURA RESORTS**: Booking platform stack and real-time features.
8. **Project: QUICKMEDI**: Healthcare platform tech stack and functionality.
9. **Experience: Brototype**: Self-taught MERN stack training experience and roles.
10. **EDUCATION**: University degrees, BCA background, and academic credentials.

---

# 12. Local Dense Vector Embeddings

- **Embedding Model**: `Xenova/all-MiniLM-L6-v2` loaded via `@huggingface/transformers` (`^4.2.0`).
- **Vector Dimensions**: **384 dimensions**.
- **Execution Environment**: Embedded directly inside Node.js process memory via ONNX Runtime. No remote API calls are required for vector generation, eliminating external embedding API costs and reducing query latency.

---

# 13. MongoDB Atlas Vector Search Index

- **Database**: `askmycv`
- **Collection**: `knowledges`
- **Index Name**: `knowledge_vector_index`
- **Index Definition**:
  ```json
  {
    "fields": [
      {
        "type": "vector",
        "path": "embedding",
        "numDimensions": 384,
        "similarity": "cosine"
      }
    ]
  }
  ```

---

# 14. Vector Retrieval Engine

Implemented in [`server/src/services/retrieval.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/retrieval.service.js) executing Mongoose pipeline:

```js
const pipeline = [
  {
    $vectorSearch: {
      index: "knowledge_vector_index",
      path: "embedding",
      queryVector: queryEmbedding,
      numCandidates: 50,
      limit: 5
    }
  },
  {
    $project: {
      content: 1,
      source: 1,
      type: 1,
      section: 1,
      project: 1,
      score: { $meta: "vectorSearchScore" }
    }
  }
];
```

---

# 15. Semantic Retrieval Evaluation & Testing

During testing across diverse recruiter query categories, the retrieval engine performed with high cosine similarity scores:

- **Exact Skill Match**: *"What frontend frameworks does candidate know?"* -> Matches `TECHNICAL SKILLS` (Score: `0.7812`).
- **Project Specific Query**: *"What database was used in NEXTZEN?"* -> Matches `Project: NEXTZEN` (Score: `0.6933`).
- **Out-of-Scope Query**: *"Does the candidate have Kubernetes experience?"* -> Returns semantically closest chunk (Score: `0.6670`). Because the score remains above 0.60, the chunk is passed to the LLM, where the strict RAG prompt forces the model to decline the claim.

---

# 16. Relevance Score Thresholding

Implemented in [`server/src/utils/relevance.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/utils/relevance.js):
- **Threshold**: `0.60`.
- Filters out weak candidate vector matches with cosine scores `< 0.60`. Keeps high-confidence project and education context while discarding low-confidence vector noise.

---

# 17. RAG System Prompt Engineering

Implemented in [`server/src/prompts/rag.prompt.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/prompts/rag.prompt.js):

```js
function buildRagPrompt(question, contextChunks) {
  const contextText = contextChunks
    .map((c, i) => `[Source ${i + 1}: ${c.section || c.project || "Resume"}]\n${c.content}`)
    .join("\n\n");

  return `You are an AI assistant representing the candidate's resume (CV).
Your task is to answer the recruiter's question accurately using ONLY the provided CV context below.

STRICT INSTRUCTIONS:
1. Answer ONLY using the provided CV context.
2. Do NOT invent, assume, or extrapolate any skills, tools, or experiences not explicitly stated.
3. If the context does not contain the answer, politely respond: "I couldn't find that information in the provided CV."
4. Be professional, clear, and concise.

CV Context:
${contextText}

Question: ${question}

Answer:`;
}
```

---

# 18. Groq LLM Cloud Integration

- **SDK**: `groq-sdk` (`^1.5.0`)
- **LLM Model**: `openai/gpt-oss-120b`
- **Configuration**:
  - `reasoning_effort: "low"`
  - `max_completion_tokens: 1000`
- **Execution**: Delivers high-speed natural language generation with ultra-low latency.

---

# 19. Complete End-to-End RAG Lifecycle

1. Recruiter enters a natural language query into the React UI.
2. Frontend dispatches `POST /api/chat` payload.
3. Express controller routes query to `askRag()` in [`server/src/services/rag.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/rag.service.js).
4. [`server/src/services/embedding.service.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/services/embedding.service.js) vectorizes the query into a 384-dimensional dense array.
5. MongoDB Atlas Vector Search retrieves top 5 candidate chunks from `knowledges` collection.
6. [`server/src/utils/relevance.js`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/utils/relevance.js) filters out chunks with scores `< 0.60`.
7. Context chunks are injected into the RAG system prompt template.
8. Groq Cloud SDK executes `openai/gpt-oss-120b` inference.
9. Backend returns JSON response payload containing answer text and source attribution arrays.
10. React UI renders markdown answer, displays source cards, and auto-scrolls the viewport.

---

# 20. Direct Prompting vs. RAG Benchmark Evaluation

The evaluation endpoint ([`POST /api/evaluation/compare`](file:///c:/Users/ADMIN/OneDrive/Desktop/AI_LLM/WEEK%20-%203/askmycv/server/src/controllers/evaluation.controller.js)) illustrates the fundamental necessity of RAG when querying private documents:

### Benchmark Test Result:

```json
// POST /api/evaluation/compare
{
  "question": "What database was used in NEXTZEN?"
}

// Response Output:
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

**Evaluation Summary**:
- **Without Context (Direct LLM)**: Lacks private resume access and hallucinates PostgreSQL.
- **With Context (RAG Execution)**: Correctly identifies MongoDB grounded in the retrieved `Project: NEXTZEN` vector chunk.

---

# 21. Hallucination Mitigation Techniques

AskMyCV applies a 4-tier anti-hallucination defense:

```text
+-----------------------+     +-----------------------+     +-----------------------+     +-----------------------+
|  1. PDF Vectorizing   | ──> | 2. Cosine Filtering   | ──> | 3. Negative Prompting | ──> | 4. Source Citation    |
| (384-d MiniLM-L6-v2)  |     |   (Threshold >= 0.60) |     |  (Strict Guardrails)  |     |  (Visible Transparency)|
+-----------------------+     +-----------------------+     +-----------------------+     +-----------------------+
```

---

# 22. Handling Out-of-Scope Questions

When recruiters ask about technologies unlisted in candidate resume (e.g., Kubernetes, Rust, Ruby on Rails):
1. Vector Search returns weak matches or closest semantic neighbors.
2. Relevance filtering removes candidates with similarity `< 0.60`.
3. If no chunks pass, or if remaining context lacks explicit proof, the LLM prompt instructions compel the system to reply:
   > *"I couldn't find that information in the provided CV."*

---

# 23. Detailed Step-by-Step Data Lifecycles

### 11-Step RAG Query Lifecycle

```text
[Step 1: User Action] (Click Prompt Pill / Type Input)
       │
       ▼
[Step 2: React State Update] (setMessages + loading=true)
       │
       ▼
[Step 3: Axios HTTP Dispatch] (POST http://localhost:5000/api/chat)
       │
       ▼
[Step 4: Express Controller Route] (chat.controller.js -> req.body.question)
       │
       ▼
[Step 5: RAG Orchestration] (rag.service.js -> askRag())
       │
       ▼
[Step 6: Local Vector Embedding] (embedding.service.js -> 384-d Float32 Array)
       │
       ▼
[Step 7: MongoDB Atlas Search] (retrieval.service.js -> $vectorSearch top 5)
       │
       ▼
[Step 8: Relevance Thresholding] (relevance.js -> score >= 0.60 filter)
       │
       ▼
[Step 9: RAG Prompt Assembly] (rag.prompt.js -> Context + Guardrails)
       │
       ▼
[Step 10: Groq LLM Inference] (llm.service.js -> openai/gpt-oss-120b)
       │
       ▼
[Step 11: Response & UI Render] (Message.jsx + SourceCitation.jsx + AutoScroll)
```

---

### Step-by-Step Profile Extraction & Sync Lifecycle

```text
[resume.pdf Upload/Ingest]
       │
       ▼
[pdf.service.js -> extractResumeText()]
       │
       ▼
[profile.service.js -> extractProfileFromResumeText()]
       │
       ▼
[Profile.findOneAndUpdate() in MongoDB Atlas 'profiles' Collection]
       │
       ▼
[GET /api/profile Called on React App.jsx Mount]
       │
       ▼
[Hydrates React State: profile]
       │
       ▼
[Rendered in Header, ChatWindow Greeting, Sidebar & RightSidebar Cards]
```

---

# 24. Error Handling & Resilience

- **Empty / Invalid Query**: Returns HTTP 400 Bad Request if `question` is blank.
- **Missing Resume PDF**: Gracefully logs missing PDF path and returns HTTP 404.
- **Database Disconnection**: Mongodb reconnection retries with fallback error logging.
- **Groq API Rate Limiting / Interruption**: Caught in service try-catch blocks and returns fallback client error message without crashing Node.js process.

---

# 25. Environment Variables Configuration

### Server Environment Setup (`server/.env`):
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/askmycv?retryWrites=true&w=majority
GROQ_API_KEY=gsk_your_groq_api_key_here
```

### Client Environment Setup (`client/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

---

# 26. Installation Guide

```bash
# Clone or navigate to the project root
cd askmycv

# Install backend server dependencies
cd server
npm install

# Install frontend client dependencies
cd ../client
npm install
```

---

# 27. Running the Application

### 1. Start the Backend Server (Terminal 1)
```bash
cd server
npm run dev
# Starts Express server on http://localhost:5000 with nodemon hot-reload
```

### 2. Start the Frontend Client (Terminal 2)
```bash
cd client
npm run dev
# Starts Vite development server on http://localhost:5173
```

---

# 28. Verification & Summary

AskMyCV presents a comprehensive, production-grade reference implementation of a Retrieval-Augmented Generation (RAG) system built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Express 5**, **MongoDB Atlas Vector Search**, in-memory HuggingFace transformer embeddings (**`Xenova/all-MiniLM-L6-v2`**, 384 dimensions), and **Groq Cloud `openai/gpt-oss-120b` LLM inference**.

By combining section-aware resume chunking, cosine relevance filtering (`0.60`), dynamic candidate profile extraction, and strict system prompt guardrails, AskMyCV provides recruiters with fast, verified, context-grounded answers backed by explicit source attribution.
