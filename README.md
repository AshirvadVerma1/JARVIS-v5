# JARVIS v5 — Local-First Agentic Code Repair (Docker Sandbox Edition)
JARVIS is a local-first multi-agent software repair workbench built with **FastAPI**, **LangGraph**, **LangChain**, **Ollama (`qwen2.5-coder:3b`)**, **AST static security screening**, **SQLite history**, and **hardened Docker sandbox execution**.

## Architecture

```
Observer (Docker Baseline)
   └─▶ Investigator (LLM Root-Cause Hypothesis)
          └─▶ Repair Agent (Candidate Patch Generation)
                 └─▶ Critic (Diff & Signature Review)
                        └─▶ Security Agent (AST Allowlist Screening)
                               └─▶ Testing Agent (Hardened Docker Sandbox)
                                      └─▶ Supervisor (Select Minimal Passing Patch)
                                             └─▶ Human Approval (Re-Verify & Separate Export)
```

## Key Security Guarantees (Defense-in-Depth)

# 🤖 JARVIS v5
## Local-First Agentic AI Code Repair & Autonomous Debugging System

<p align="center">
  <b>Build Smarter • Debug Faster • Repair Safer</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11-blue?logo=python" />
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi" />
  <img src="https://img.shields.io/badge/LangGraph-Agentic_AI-purple" />
  <img src="https://img.shields.io/badge/Ollama-Local_LLM-black" />
  <img src="https://img.shields.io/badge/Docker-Sandbox-2496ED?logo=docker" />
  <img src="https://img.shields.io/badge/License-Not_Specified-lightgrey" />
</p>

---

# 🌍 Overview

**JARVIS v5** is a local-first, multi-agent AI-powered software repair system designed to investigate bugs, generate intelligent code patches, evaluate potential solutions, and validate repairs inside isolated Docker environments.

The project combines:

- 🧠 Agentic Artificial Intelligence
- 🤖 Local Large Language Models
- 🔄 Autonomous Debugging Workflows
- 🛠️ AI-Powered Code Repair
- 🐳 Docker-Based Sandboxed Execution
- 🛡️ Static Security Analysis
- 💾 Persistent Repair Memory
- 🔗 GitHub Integration
- 👨‍💻 Human-in-the-Loop Approval

JARVIS aims to make AI-assisted software debugging more accessible, transparent, secure, and developer-controlled.

> **Our Vision:** Build an intelligent software engineering assistant capable of investigating code failures, proposing repairs, testing solutions, and helping developers resolve issues with minimal manual effort.

---

# 🎯 Problem Statement

Software development involves continuous debugging, testing, and maintenance.

Developers frequently face several challenges:

### 1. Time-Consuming Debugging

Finding the root cause of a software failure can require extensive manual investigation.

### 2. Repetitive Repair Cycles

Developers often need to repeatedly modify code, execute tests, and analyze failures.

### 3. Security Risks

Executing automatically generated code without proper isolation can introduce security vulnerabilities.

### 4. Cloud API Dependency

Many AI coding solutions depend on external APIs, increasing operational costs and creating privacy concerns.

### 5. Limited Automation

Traditional debugging tools generally require significant human involvement throughout the repair process.

### 6. Lack of Transparent Validation

AI-generated fixes may appear correct without actually resolving the original problem.

---

# 💡 Proposed Solution

JARVIS introduces a multi-agent software repair workflow.

Instead of relying on a single AI model to perform every task, the system distributes responsibilities across specialized agents.

Each agent performs a specific operation.

The workflow includes:

1. Detecting software failures.
2. Investigating potential root causes.
3. Generating candidate code patches.
4. Reviewing proposed modifications.
5. Screening potentially unsafe code.
6. Executing tests inside Docker.
7. Comparing candidate solutions.
8. Selecting an appropriate passing patch.
9. Requesting human approval.
10. Exporting approved repairs.

This approach combines AI-driven automation with controlled execution and developer oversight.

---

# 🧠 Multi-Agent Architecture

JARVIS uses LangGraph and LangChain to organize its agentic repair workflow.

## 🔄 Agent Execution Pipeline

```text
                    ┌──────────────────────┐
                    │   Developer Input    │
                    │  Repository / Error  │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    Observer Agent    │
                    │  Baseline Execution  │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │  Investigator Agent  │
                    │  Root Cause Analysis │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │     Repair Agent     │
                    │ Candidate Generation │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │     Critic Agent     │
                    │  Patch Evaluation    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    Security Agent    │
                    │   Static Screening   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │     Testing Agent    │
                    │    Docker Sandbox    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Supervisor Agent   │
                    │  Candidate Selection │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    Human Approval    │
                    │   Review & Export    │
                    └──────────────────────┘
```

---

# 🤖 Specialized AI Agents

| Agent | Responsibility |
|---|---|
| 🔍 Observer | Executes baseline tests and identifies failures |
| 🧠 Investigator | Analyzes errors and investigates root causes |
| 🛠️ Repair Agent | Generates candidate code modifications |
| 🧐 Critic | Reviews patches and evaluates proposed changes |
| 🛡️ Security Agent | Performs static security screening |
| 🧪 Testing Agent | Executes candidate repairs inside Docker |
| 🎯 Supervisor | Selects an appropriate passing solution |
| 👨‍💻 Human Approval | Reviews and authorizes final repairs |

---

# 🚀 Key Features

## 🧠 1. Local-First AI Inference

JARVIS prioritizes local AI execution using Ollama.

### Default Model

`qwen2.5-coder:3b`

### Benefits

- No paid API key required for default local inference.
- Reduced dependency on external AI services.
- Greater control over model execution.
- Configurable model parameters.
- Optional integration with cloud AI providers.

### Supported Provider Configuration

| Provider | Configuration |
|---|---|
| Ollama | Default local provider |
| Hugging Face | Optional |
| Groq | Optional |
| Google Gemini | Optional |

---

## 🔄 2. Autonomous Agentic Repair

JARVIS organizes debugging into multiple specialized stages.

### Capabilities

- Failure investigation.
- Root-cause hypothesis generation.
- Candidate patch generation.
- Patch evaluation.
- Automated testing.
- Iterative repair attempts.
- Supervisor-based selection.

The number of repair attempts can be configured.

```env
MAX_CANDIDATES=3
MAX_ITERATIONS=3
```

---

## 🐳 3. Docker-Based Sandbox Execution

JARVIS is designed to execute candidate code inside isolated Docker containers.

The documented sandbox configuration includes:

- Disabled container networking.
- Read-only filesystem configuration.
- Restricted Linux capabilities.
- Non-root execution.
- CPU and memory restrictions.
- Process limits.
- Execution timeouts.
- Temporary workspace cleanup.

### Example Sandbox Configuration

```env
DOCKER_IMAGE=python:3.11-slim

DOCKER_TIMEOUT_SECONDS=15

DOCKER_MEMORY_LIMIT=512m

DOCKER_CPU_LIMIT=1

DOCKER_PIDS_LIMIT=64

DOCKER_USER=65534:65534
```

### Security Objective

Prevent candidate code from executing directly on the host when Docker is unavailable.

The documented implementation uses a fail-closed approach rather than falling back to host execution.

**Important:** Docker sandboxing reduces risk but does not guarantee complete protection against malicious code. Security properties must be verified through implementation review and testing.

---

## 🛡️ 4. Static Security Screening

JARVIS uses Python AST-based analysis to screen generated Python code.

The documented screening rules include checks for:

- Syntax errors.
- Restricted imports.
- Potentially dangerous function calls.
- Relative imports.
- Dunder-based escape patterns.
- Other disallowed constructs.

Examples of restricted operations include:

```python
eval()
exec()
open()
__import__()
```

Static screening is an additional security layer and does not replace container isolation.

For non-Python languages, the documented screening approach is pattern-based.

---

## 🌐 5. Multi-Language Repair

JARVIS describes support for multiple programming languages.

| Language | Sandbox Image |
|---|---|
| Python | python:3.11-slim |
| JavaScript | node:22-slim |
| TypeScript | node:22-slim |
| Java | eclipse-temurin:21-jdk |
| Go | golang:1.24 |

### Language-Specific Testing

The documented workflow supports:

- Python unittest.
- Node.js built-in test runner.
- Java test classes with a main method.
- Go test.

Repositories requiring external dependencies may need custom Docker images and test configurations.

---

## 💾 6. Intelligent Repair Memory

JARVIS includes a repair-memory component intended to reuse knowledge from previously approved fixes.

### Components

- SQLite-based repair history.
- FAISS-based memory.
- Optional embedding models.
- Human-approved repair records.

### Objectives

- Preserve useful repair information.
- Retrieve relevant historical fixes.
- Support future debugging workflows.
- Reduce unnecessary repeated investigation.

Actual retrieval quality depends on implementation, available repair history, and embedding configuration.

---

## 🔗 7. GitHub Integration

JARVIS includes Git-oriented development workflows.

### Documented Capabilities

- Repository cloning.
- Git snapshots.
- Patch application.
- Automatic rollback.
- Manual rollback.
- Optional draft pull-request creation.

### Optional GitHub Configuration

```env
GITHUB_TOKEN=
```

A GitHub token is required only for workflows that need authenticated GitHub operations, such as accessing private repositories or creating pull requests.

Never commit real authentication tokens.

---

## 👨‍💻 8. Human-in-the-Loop Approval

JARVIS is designed to preserve developer control over final modifications.

### Approval Workflow

1. AI generates candidate fixes.
2. Security screening evaluates candidates.
3. Docker executes validation tests.
4. The supervisor selects a passing candidate.
5. The developer reviews the proposed patch.
6. The approved repair is re-verified.
7. Final artifacts are exported separately.

### Exported Artifacts

The documented workflow can produce:

- Repaired source code.
- Unified patch files.
- JSON repair reports.

The original project files are intended to remain unchanged during the separate export process.

---

# 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| Backend Framework | FastAPI |
| Agent Orchestration | LangGraph |
| LLM Integration | LangChain |
| Local AI Runtime | Ollama |
| Default Coding Model | Qwen2.5-Coder 3B |
| Optional AI Providers | Hugging Face, Groq, Gemini |
| Containerization | Docker |
| Static Analysis | Python AST |
| Database | SQLite |
| Vector Memory | FAISS |
| Version Control | Git |
| Repository Integration | GitHub |
| Automated Testing | Pytest and language-specific runners |

---

# 📁 Project Structure

The following structure illustrates the documented components of JARVIS.

```text
JARVIS-v5/
│
├── app/
│   ├── main.py
│   ├── engine.py
│   ├── sandbox.py
│   ├── languages.py
│   ├── projects.py
│   ├── fixmemory.py
│   └── gitops.py
│
├── benchmarks/
│
├── scripts/
│   ├── check_provider.py
│   └── benchmark.py
│
├── tests/
│
├── sample_app/
│   └── calculator.py
│
├── data/
│
├── exports/
│
├── requirements.txt
├── .env.example
├── .gitignore
├── SETUP_HINGLISH.md
└── README.md
```

The exact directory structure may differ depending on the repository version.

---

# ⚙️ Installation Guide

## Prerequisites

Install the following software:

- Python
- Git
- Docker Desktop or Docker Engine
- Ollama

Ensure Docker and Ollama are available before starting JARVIS.

---

## Step 1: Clone Repository

```powershell
git clone https://github.com/AshirvadVerma1/JARVIS-v5.git

cd JARVIS-v5
```

**Note:** The repository URL above is the intended project URL. Create the repository with this name before using the command.

---

## Step 2: Create Python Virtual Environment

```powershell
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

---

## Step 3: Install Dependencies

```powershell
pip install -r requirements.txt
```

---

## Step 4: Configure Environment

Copy the example configuration:

```powershell
Copy-Item .env.example .env
```

### Default Local Configuration

```env
AI_PROVIDER=ollama

AI_MODEL=qwen2.5-coder:3b

OLLAMA_BASE_URL=http://127.0.0.1:11434

OLLAMA_NUM_CTX=8192

AI_TEMPERATURE=0.1

AI_TIMEOUT_SECONDS=90

LANGSMITH_TRACING=false

MAX_CANDIDATES=3

MAX_ITERATIONS=3

SQLITE_DB_PATH=data/jarvis.db

EXPORTS_DIR=exports
```

The default configuration is designed for local model inference.

---

## Step 5: Download Local AI Model

```powershell
ollama pull qwen2.5-coder:3b
```

Verify the model:

```powershell
ollama list
```

Ensure the Ollama service is running.

---

## Step 6: Prepare Docker Sandbox

Start Docker Desktop.

Download the Python sandbox image:

```powershell
docker pull python:3.11-slim
```

Verify Docker:

```powershell
docker info
```

### Optional Language Images

```powershell
docker pull node:22-slim
```

```powershell
docker pull eclipse-temurin:21-jdk
```

```powershell
docker pull golang:1.24
```

---

## Step 7: Verify AI Provider

```powershell
python -m scripts.check_provider
```

This command is intended to verify the configured AI provider.

---

## Step 8: Run Automated Tests

```powershell
python -m pytest -q tests
```

Review the test results before using JARVIS with real repositories.

---

## Step 9: Start JARVIS

```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Open the dashboard:

**http://127.0.0.1:8000**

---

# 🧪 Testing and Benchmarking

JARVIS includes commands for automated validation and repair benchmarking.

## Automated Test Suite

```powershell
python -m pytest -q tests
```

## AI Provider Verification

```powershell
python -m scripts.check_provider
```

## Multi-Bug Benchmark

```powershell
python -m scripts.benchmark
```

### Suggested Evaluation Metrics

| Metric | Purpose |
|---|---|
| Repair Success Rate | Measure successfully repaired test cases |
| Test Pass Rate | Evaluate candidate correctness |
| Average Repair Time | Measure repair efficiency |
| Iteration Count | Track repair attempts |
| Security Rejection Rate | Track rejected candidate patches |
| Human Approval Rate | Evaluate developer acceptance |
| Regression Rate | Identify unintended failures |

Benchmark results should be published only after running and recording actual evaluations.

---

# 🔐 Security Configuration

JARVIS documents a defense-in-depth sandbox configuration.

### Docker Security Controls

```text
--rm

--network none

--read-only

--cap-drop ALL

--security-opt no-new-privileges

--memory 512m

--memory-swap 512m

--cpus 1

--pids-limit 64

--user 65534:65534

--tmpfs /tmp:rw,noexec,nosuid,size=64m
```

Additional documented protections include:

- Read-only workspace mounts.
- Container execution timeouts.
- Forced cleanup of timed-out containers.
- Static code screening.
- Human approval before exporting repairs.

### Important Security Disclaimer

JARVIS is an experimental AI-assisted code repair system.

AI-generated code should be treated as untrusted until reviewed.

Container isolation, static screening, and automated tests reduce risks but cannot guarantee complete security or correctness.

Do not execute unknown or untrusted repositories outside an appropriately secured environment.

---

# 🔄 Example Repair Workflow

Consider a Python project containing a faulty function.

### Original Code

```python
def add(a, b):
    return a - b
```

### Expected Behavior

```python
assert add(5, 3) == 8
```

### Intended JARVIS Workflow

**Step 1: Observer**

Runs baseline tests and detects the failure.

**Step 2: Investigator**

Analyzes the failing assertion and identifies a possible arithmetic logic error.

**Step 3: Repair Agent**

Generates a candidate modification.

```python
def add(a, b):
    return a + b
```

**Step 4: Critic**

Reviews the proposed code change.

**Step 5: Security Agent**

Screens the candidate patch.

**Step 6: Testing Agent**

Runs the modified code and tests inside Docker.

**Step 7: Supervisor**

Selects the passing candidate.

**Step 8: Human Approval**

The developer reviews and approves the proposed fix.

**Step 9: Export**

The approved repair is exported with supporting artifacts.

This is an illustrative workflow, not a recorded benchmark result.

---

# ⚡ Why JARVIS?

| Traditional Debugging | JARVIS Approach |
|---|---|
| Manual error investigation | AI-assisted root-cause analysis |
| Manual patch creation | Candidate patch generation |
| Repeated manual testing | Automated sandbox validation |
| Single-stage debugging | Multi-agent repair workflow |
| Manual comparison of fixes | Supervisor-based selection |
| Uncontrolled execution risk | Docker-based isolation controls |
| Limited repair history | Persistent repair memory |
| Manual final integration | Human-approved repair export |

---

# 🌱 Real-World Applications

JARVIS is designed for potential applications in:

### 👨‍💻 Software Development

Assist developers with investigating bugs and proposing repairs.

### 🏢 Software Maintenance

Support maintenance workflows for existing codebases.

### 🎓 Programming Education

Help students understand debugging and automated testing.

### 🧪 Quality Assurance

Evaluate candidate code changes through repeatable tests.

### 🔐 Secure AI Development Research

Explore safer execution workflows for AI-generated code.

### 🤖 Agentic AI Research

Experiment with multi-agent collaboration and iterative software repair.

---

# 🚧 Known Limitations

JARVIS currently documents the following limitations:

1. Local model performance depends on available hardware.
2. AI-generated fixes may be incorrect or incomplete.
3. Default sandbox images do not automatically install external dependencies.
4. Some repositories require custom Docker images.
5. Non-Python security screening uses pattern-based checks.
6. Automated tests cannot prove complete correctness.
7. Docker isolation does not eliminate all execution risks.
8. Complex multi-file repairs may require additional iterations.
9. GitHub operations may require authentication.
10. Human review remains essential.

---

# 🔮 Future Roadmap

## Phase 1: Core Repair Intelligence

- [ ] Improve root-cause analysis.
- [ ] Improve candidate patch quality.
- [ ] Optimize iterative repair workflows.
- [ ] Expand automated test coverage.

## Phase 2: Advanced Agentic Capabilities

- [ ] Add more specialized agents.
- [ ] Improve multi-agent coordination.
- [ ] Introduce adaptive repair strategies.
- [ ] Improve repair memory retrieval.

## Phase 3: Developer Experience

- [ ] Build advanced execution dashboards.
- [ ] Add detailed agent activity visualization.
- [ ] Improve patch comparison interfaces.
- [ ] Expand GitHub integration.

## Phase 4: Security and Reliability

- [ ] Conduct independent sandbox security audits.
- [ ] Evaluate additional container runtimes.
- [ ] Improve dependency isolation.
- [ ] Expand security regression tests.

## Phase 5: Evaluation and Research

- [ ] Publish reproducible repair benchmarks.
- [ ] Compare local coding models.
- [ ] Measure repair success rates.
- [ ] Evaluate larger repositories.
- [ ] Improve multi-language support.

---

# 🤝 Contributing

Contributions are welcome.

Areas of interest include:

- Agentic AI workflows.
- Local LLM integration.
- Automated debugging.
- Software testing.
- Docker sandbox security.
- GitHub automation.
- Repair evaluation.
- Developer experience.

### Contribution Workflow

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Run relevant tests.
5. Submit a pull request.

---

# 👨‍💻 Developer

### Ashirvad Verma

**AI & Software Development Enthusiast**

GitHub:

https://github.com/AshirvadVerma1

---

# ⚠️ Disclaimer

JARVIS is an experimental AI-assisted software engineering project.

Generated repairs must be reviewed and validated before use in production environments.

Security controls described in this documentation represent the intended system design and should be independently verified against the actual implementation.

---

# ⭐ Support the Project

If you find JARVIS useful:

- ⭐ Star the repository.
- 🍴 Fork the project.
- 🐛 Report issues.
- 💡 Suggest improvements.
- 🤝 Contribute code.

---

<p align="center">
  <b>JARVIS v5</b>
</p>

<p align="center">
  Intelligent Debugging • Agentic Code Repair • Local AI • Docker Sandboxing
</p>

<p align="center">
  <b>Built with ❤️ by Ashirvad Verma</b>
</p>

1. **No host fallback**: If Docker CLI, daemon, or `python:3.11-slim` is missing, execution stops with `DOCKER_UNAVAILABLE`. Candidate code never runs on the host machine.
2. **AST static screening before Docker**: Blocks syntax errors, disallowed imports (`os`, `subprocess`, `socket`, etc.), relative imports, dangerous calls (`eval`, `exec`, `open`, `__import__`, etc.), and dunder escapes (`__subclasses__`, `__globals__`, etc.).
3. **Hardened Docker flags**:
   - `--rm`
   - `--network none`
   - `--read-only`
   - `--cap-drop ALL`
   - `--security-opt no-new-privileges`
   - `--memory 512m` and `--memory-swap 512m`
   - `--cpus 1`
   - `--pids-limit 64`
   - `--user 65534:65534` (non-root)
   - `--tmpfs /tmp:rw,noexec,nosuid,size=64m`
   - Read-only workspace mount (`/workspace:ro`)
4. **Timeout & forced cleanup**: Timed-out containers are forcibly removed via `docker rm -f <name>` and staged temp folders are deleted in `finally`.
5. **Human approval gate**: Original `sample_app/calculator.py` is never overwritten. Approved patches are re-verified inside Docker and exported separately into `exports/` along with unified `.patch` and JSON report.

## v4 features

| Feature | Where |
|---|---|
| Multi-file repair; Python, JavaScript, TypeScript, Java, Go | `app/languages.py`, `app/projects.py` |
| Reflect-and-retry agent loop (`MAX_ITERATIONS`) | `app/engine.py` |
| FAISS memory of human-approved fixes | `app/fixmemory.py` |
| GitHub clone, issue input, draft PR | `app/gitops.py` |
| Git snapshot, apply, auto and manual rollback | `app/gitops.py` |
| gVisor / Firecracker via `SANDBOX_RUNTIME` (fails closed; not tested) | `app/sandbox.py` |
| Multi-bug benchmark: `python -m scripts.benchmark` | `benchmarks/` |

Limits: repositories must use stdlib-only tests (`unittest`, `node:test`, Java `*Test.java` with `main`,
`go test`) because the sandbox has no network and installs nothing. A repo with dependencies needs a
custom image (`DOCKER_IMAGE*`) and optionally `jarvis.json` `{"test_command": [...]}`. Screening for
non-Python code is pattern based; the container is the real boundary. The patched code runs in the same
process as its tests, so review every diff before approving.

## Quick Start

```bash
# 1. Virtual environment & dependencies
python3 -m venv .venv
source .venv/bin/activate        # Windows: .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# 2. Configure environment (defaults to local Ollama, zero paid API keys)
cp .env.example .env             # Windows: Copy-Item .env.example .env

# 3. Pull sandbox image & local model
docker pull python:3.11-slim
ollama pull qwen2.5-coder:3b

# 4. Verify provider & run automated tests
python -m scripts.check_provider
python -m pytest -q tests

# 5. Start dashboard
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Open `http://127.0.0.1:8000` in your browser.

See [SETUP_HINGLISH.md](SETUP_HINGLISH.md) for detailed Windows PowerShell instructions.
