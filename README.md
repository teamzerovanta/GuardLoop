# GuardLoop — AI-Based Red Team Agent for MAPTA-Driven Vulnerability Assessment

An AI-assisted red-team orchestration platform that uses a **Multi-Agent Planning and Technique-Retrieval Architecture (MAPTA)** to support controlled, sandbox-based vulnerability assessment.

## 1. Overview
GuardLoop combines an iterative **Observe–Orient–Decide–Act (OODA)** workflow, Large Language Model (LLM) decision-making, **RAG (TF-IDF + ChromaDB)** security technique retrieval, and strict **Docker sandbox & safety guardrails** under human oversight.

## 2. Frontend Modules (RTA-Frontend)
- **Command Overview:** Real-time assessment KPIs, 4-stage MAPTA pipeline navigation, and OODA/severity telemetry charts.
- **OODA Agent Monitor:** Interactive playback of Observe -> Orient -> Decide -> Act cycles with LLM decision rationale, policy validation checks, TF-IDF/ChromaDB similarity gauges, and isolated execution stdout.
- **Knowledge Base:** Searchable security technique repository mapped to MITRE ATT&CK with TF-IDF, ChromaDB, and Hybrid ranking modes.
- **Sandbox & Scope / Safety Controls:** Default isolated Docker bridge mode (172.18.0.0/24), target allow-list validation, human authorization gate for Authorized Engagement mode, and a global Emergency Kill Switch.
- **Findings & Reports:** CVSS-classified vulnerability records, planned CVE/ATT&CK correlation views, and structured exportable assessment reports.

## 3. Running Locally
    npm install
    npm run dev

## 4. Team Zerovanta
- **Zohaib Madni**
- **Hamza Hayat**
- **Muhammad Muneeb**

**Supervisor:** Dr. Rubina Ghazal  
**Department:** University Institute of Information Technology (UIIT), PMAS-Arid Agriculture University, Rawalpindi
