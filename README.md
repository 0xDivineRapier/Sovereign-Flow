<div align="center">

# 🏛️ SovereignFlow

**The Next-Generation Sovereign Transaction Engine**  
*High-Frequency ISO 20022 Settlement & Wasm Policy Enforcement*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Rust](https://img.shields.io/badge/rust-1.75%2B-orange.svg)](https://www.rust-lang.org)
[![Wasm](https://img.shields.io/badge/wasm-component--model-654FF0.svg)](https://component-model.bytecodealliance.org/)
[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![BIS Nexus](https://img.shields.io/badge/compliance-BIS_Nexus-0056D2.svg)](https://www.bis.org/about/bisih/topics/fmis/nexus.htm)

[Features](#features) • [Architecture](#architecture) • [Getting Started](#getting-started) • [Contributing](#contributing)

</div>

---

## 📋 Overview

**SovereignFlow** is an open-source financial transaction runtime designed for the **BIS Nexus** cross-border payment scheme. It addresses the critical need for speed and sovereignty in interbank settlement.

Traditional settlement engines are monolithic and slow to update. SovereignFlow decouples **mechanism** (parsing/routing) from **policy** (compliance/sanctions) using the **WebAssembly Component Model**.

This repository hosts the **SovereignFlow Dashboard**, a developer workbench for:
1.  **Visualizing** and validating raw ISO 20022 (pacs.008) XML messages.
2.  **Generating** Rust integration tests using GenAI.
3.  **Auditing** compliance specs for the Nexus Gateway.

## ✨ Features

### 🚀 High-Performance Engine (Concept)
- **Zero-Copy Parsing**: Rust-based parsers handle ISO 20022 payloads with nanosecond latency.
- **Fail-Closed Security**: Default-deny architecture ensures no transaction clears without explicit policy approval.

### 🛠️ Developer Workbench (Included in Repo)
- **ISO 20022 Visualizer**: A real-time XML parser that validates UETR formats, settlement amounts, and agent BICs against the schema.
- **AI QA Suite**: Integrated with Google Gemini to automatically generate `tokio` + `wasmtime` integration tests for your Rust modules.
- **Workflow Guide**: interactive stepper to guide developers through the Ingest → Specify → Verify → Deploy lifecycle.

## 🏗️ Architecture

SovereignFlow follows a **Host/Guest** architecture:

1.  **The Host (Rust)**: Manages TCP streams, parses XML headers (zero-copy), and creates the execution environment.
2.  **The Guest (Wasm)**: Contains the specific jurisdictional rules (e.g., "Reject transactions > $10k from Country X"). These are hot-swappable.

```mermaid
graph TD
    A[Inbound ISO 20022] -->|TCP Stream| B(Rust Host Runtime)
    B -->|Parse Header| C{Zero-Copy Parser}
    C -->|Context| D[Wasm Sandbox]
    D -->|Load| E[Policy.wasm]
    E -->|Decision| B
    B -->|Route| F[Settlement Ledger]
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ (for the Dashboard)
- **Rust** 1.75+ (if compiling the Engine backend)
- **Google Gemini API Key** (for the QA Generator)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/google-gemini/sovereign-flow.git
   cd sovereign-flow
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   SovereignFlow uses Google Gemini for generating test suites. Ensure your environment is set up:
   *The app uses `process.env.API_KEY` injected at build/runtime.*

4. **Run the Dashboard**
   ```bash
   npm start
   ```
   Open [http://localhost:8080](http://localhost:8080) to view the workbench.

## 📚 Documentation

- **[ISO 20022 Spec](https://www.iso20022.org/iso-20022-message-definitions?exp=pacs.008)**: Definition for `pacs.008.001.08`.
- **[BIS Nexus](https://www.bis.org/about/bisih/topics/fmis/nexus.htm)**: Blueprint for cross-border instant payments.

## 🤝 Contributing

We welcome contributions from the fintech and open-source communities!

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with Rust, React, and 🦀.</sub>
</div>
