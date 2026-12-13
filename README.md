<div align="center">

# GuardLoop
### AI-Based Red Team Agent for MAPTA-Driven Vulnerability Assessment

[![Milestone](https://img.shields.io/badge/FYP_Milestone-40%25_Evaluation_Ready-10b981?style=for-the-badge)](#)
[![Architecture](https://img.shields.io/badge/Architecture-MAPTA_%2B_OODA_Loop-059669?style=for-the-badge)](#)
[![Frontend](https://img.shields.io/badge/Frontend-React_19_%2B_Vite-0f172a?style=for-the-badge&logo=react)](#)
[![Backend](https://img.shields.io/badge/Core_Engine-Python_3.11_%2B_Docker-0f172a?style=for-the-badge&logo=python)](#)

**An AI-assisted red-team orchestration platform that combines a Multi-Agent Planning and Technique-Retrieval Architecture (MAPTA), an iterative Observe–Orient–Decide–Act (OODA) loop, RAG knowledge retrieval, and strict Docker sandbox guardrails under human oversight.**

</div>

---

## 1. Project Overview
Traditional vulnerability assessment and penetration testing require repetitive manual effort across reconnaissance, service fingerprinting, technique selection, output analysis, and structured reporting.

**GuardLoop** addresses this by uniting:
* **MAPTA (Multi-Agent Planning and Technique-Retrieval Architecture):** Grounding LLM planning in a curated security knowledge base rather than unconstrained generation.
* **Iterative OODA Workflow:** Continuously observing target telemetry, orienting service context, deciding safe next actions, and executing bounded verification commands.
* **Defense-in-Depth Safety Governance:** Enforcing default Docker bridge isolation, target allow-listing, dangerous-command blocking, human authorization prompts, and an immediate Emergency Kill Switch.

---

## 2. System Architecture

    +-----------------------------------------------------------------------------------+
    |                        GUARDLOOP COMMAND CONSOLE (React + Vite)                   |
    |  Overview  |  OODA Monitor  |  RAG Explorer  |  Sandbox & Scope  |  Safety Center |
    +-----------------------------------------+-----------------------------------------+
                                              | REST / Telemetry Stream
                                              v
    +-----------------------------------------------------------------------------------+
    |                        MAPTA CORE ORCHESTRATOR (Python 3.11)                      |
    |                                                                                   |
    |  +----------------------------------+      +-----------------------------------+  |
    |  |   1. Knowledge & Retrieval (RAG) |      |   2. Decision & Planning (OODA)   |  |
    |  |   - Markdown Security Corpus     | ---> |   - Observe -> Orient -> Decide   |  |
    |  |   - TF-IDF Lexical Search        |      |   - Multi-LLM Provider Layer      |  |
    |  |   - ChromaDB Semantic Vectors    |      |   - Structured Action Validation  |  |
    |  +----------------------------------+      +-----------------+-----------------+  |
    |                                                              |                    |
    |  +----------------------------------+      +-----------------v-----------------+  |
    |  |   4. Isolation & Safety Layer    |      |   3. Controlled Execution Layer   |  |
    |  |   - Target CIDR Allow-List       | <--- |   - Docker SDK Bridge Execution   |  |
    |  |   - Destructive Command Filter   |      |   - Mock / Simulation Mode        |  |
    |  |   - Manual Emergency Kill Switch |      |   - Strict Command Timeouts       |  |
    |  +----------------------------------+      +-----------------------------------+  |
    +-----------------------------------------------------------------------------------+
                                              | Isolated Bridge (172.18.0.0/24)
                                              v
                        +-------------------------------------------+
                        |   DELIBERATELY VULNERABLE SANDBOX TARGETS |
                        |   - DVWA Container (172.18.0.2)           |
                        |   - OWASP Juice Shop (172.18.0.3)         |
                        +-------------------------------------------+

---

## 3. Core Architectural Layers

| Layer | Responsibilities & Capabilities |
| :--- | :--- |
| **Knowledge & Retrieval Layer** | Indexes local Markdown technique playbooks using **TF-IDF** lexical similarity and **ChromaDB** vector embeddings, mapping candidate actions to **MITRE ATT&CK** IDs. |
| **Decision & Planning Layer** | Drives the **Observe → Orient → Decide → Act** loop via multi-provider LLM integration (Groq, OpenAI, Anthropic, Gemini) with structured JSON action parsing and rationale logging. |
| **Execution Layer** | Executes approved, non-destructive verification commands inside isolated **Docker** containers (ta_isolated_net) or simulated mock mode with strict timeouts. |
| **Isolation & Safety Layer** | Enforces target allow-listing, blocks destructive patterns (m -rf, DROP TABLE, external CIDRs), logs operator approvals, and provides an instant **Kill Switch**. |

---

## 4. Repository Structure & Modules

### Frontend Command Console (RTA-Frontend)
| Route | Module | Key Functionality |
| :--- | :--- | :--- |
| / | **Command Overview** | Assessment KPIs, 4-stage MAPTA pipeline navigation, and OODA/severity telemetry charts. |
| /new-assessment | **New Assessment** | Target allow-list pre-flight validation, sandbox profile selection, and scope confirmation. |
| /agent-activity | **OODA Agent Monitor** | Interactive playback of OODA cycles, LLM decision rationale, TF-IDF/ChromaDB gauges, and stdout console. |
| /knowledge-base | **Knowledge Base** | Searchable technique explorer with TF-IDF, ChromaDB, and Hybrid ranking previews. |
| /vulnerabilities | **Findings & ATT&CK** | CVSS v3.1 finding classification, evidence traces, and planned CVE / MITRE ATT&CK views. |
| /reports | **Reports** | Structured executive and technical assessment report generator with JSON export. |
| /sandbox-scope | **Sandbox & Scope** | Default Sandbox Mode vs. Human-Authorized Engagement Mode toggle and IP allow-list manager. |
| /safety-center | **Safety Controls** | Restricted command policy matrix, Emergency Kill Switch, and immutable audit log. |

### Core Python Agent Modules (Planned & In-Progress Integration)
* main.py — Application entry point, configuration loading, CLI arguments, and authorization flow.
* gent/ooda_loop.py — Iterative OODA assessment workflow controller.
* gent/decision_layer.py — Multi-LLM integration and structured action selection.
* knowledge_base/retriever.py — Hybrid technique retrieval using TF-IDF and ChromaDB.
* execution/executor.py — Docker SDK, mock execution, timeout enforcement, and stdout capture.
* isolation/kill_switch.py & isolation/network_policy.py — Target validation, command filtering, and network isolation policies.
* sandbox/Dockerfile & sandbox/docker-compose.yml — Deliberately vulnerable sandbox target definitions.

---

## 5. Technology Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Console** | React 19, Vite, React Router, Recharts, Lucide Icons, Custom CSS (Dark & Light Themes) |
| **Core Agent Engine** | Python 3.11, YAML Configuration |
| **AI & RAG Retrieval** | Multi-LLM APIs (Groq, OpenAI, Anthropic, Gemini), TF-IDF, ChromaDB |
| **Sandbox & Security** | Docker, Docker Compose, Nmap, Isolated Bridge Networking |

---

## 6. Getting Started (Local Frontend)

1. **Clone the repository:**

       git clone [https://github.com/teamzerovanta/GuardLoop.git](https://github.com/teamzerovanta/GuardLoop.git)
       cd GuardLoop

2. **Install dependencies and launch the development server:**

       npm install
       npm run dev

3. **Open in browser:** Navigate to http://localhost:5173/ (supports both **Dark Obsidian** and **Light Mode** via the top-right theme toggle).

---

## 7. Development Roadmap

- [x] **Phase 1 (40% Milestone):** Complete modular frontend architecture, interactive OODA monitor, RAG explorer, sandbox/scope governance gates, and safety controls.
- [ ] **Phase 2 (70% Milestone):** Connect Python FastAPI backend, live Docker SDK sandbox execution, TF-IDF/ChromaDB indexing, and LLM OODA decision loop.
- [ ] **Phase 3 (100% Milestone):** Automated NVD CVE backport verification, full MITRE ATT&CK matrix tagging, PDF/JSON report export, and benchmark validation.

---

## 8. Safety, Authorization & Ethical Scope
> **Disclaimer:** GuardLoop is developed strictly for academic research and authorized security assessment within isolated sandbox environments (172.18.0.0/24). Unauthorized scanning, exploitation of public systems, or destructive actions are strictly prohibited by both project policy and built-in technical guardrails.

---

## 9. Project Team — Team Zerovanta

* **Zohaib Madni**
* **Hamza Hayat**
* **Muhammad Muneeb**

**Supervisor:** Dr. Rubina Ghazal  
**Department:** University Institute of Information Technology (UIIT)  
**University:** PMAS-Arid Agriculture University, Rawalpindi
