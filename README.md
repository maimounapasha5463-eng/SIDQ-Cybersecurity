# SIDQ — UAE Digital Trust Platform

An AI-assisted cybersecurity prototype designed to help users
identify potential phishing attacks, financial scams, suspicious
URLs and sender impersonation indicators.

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Java](https://img.shields.io/badge/Java-ED8B00)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Llama](https://img.shields.io/badge/AI-Llama_3.2-blue)
![LangChain](https://img.shields.io/badge/LangChain-AI-green)
![Weka](https://img.shields.io/badge/ML-Weka-orange)
![Status](https://img.shields.io/badge/Status-Prototype-yellow)

## Project Overview

SIDQ combines artificial intelligence, machine learning,
natural language processing, behavioral analysis and
cybersecurity threat intelligence to help users evaluate
potentially fraudulent digital communications.

The project focuses on digital safety and social engineering
awareness, particularly within the UAE.

## Key Features

### AI-Powered Scam Analysis
- Local Llama 3.2 large language model.
- Integration with Ollama and LangChain.
- Detection of potential phishing and social engineering indicators.
- Analysis of urgency, psychological manipulation and credential requests.
- Human-readable security assessments and recommended precautions.

### URL Analysis and Threat Intelligence
- Suspicious URL and domain analysis.
- Google Web Risk API integration.
- VirusTotal API integration.
- OpenPhish community threat intelligence feed.
- RDAP domain registration and domain age analysis.
- Rule-based risk indicators.

### Machine Learning
- Random Forest classifier with 200 trees.
- K-Nearest Neighbors (KNN) with k = 5.
- Weka machine learning framework.
- TF-IDF feature extraction.
- Unigram and bigram text representation.
- Text normalization, including Arabic character normalization.
- Evaluation pipeline supporting precision, recall, F1-score,
  accuracy, AUC and confusion matrices.

### Style Guard — Sender Impersonation Screening
- Custom heuristic stylometry engine.
- Communication profiling using consented historical messages.
- WhatsApp text export analysis.
- Vocabulary, slang and abbreviation analysis.
- Emoji usage, punctuation and capitalization analysis.
- Message length and writing-style comparison.
- Optional AI-generated explanations of behavioral deviations.

Style Guard provides experimental warning indicators rather
than verified sender authentication.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Languages | Python, Java, JavaScript |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Python HTTP Server |
| AI Model | Meta Llama 3.2 |
| AI Runtime | Ollama |
| AI Framework | LangChain |
| Machine Learning | Weka, Random Forest, KNN |
| NLP | TF-IDF, N-grams, Text Normalization |
| Cybersecurity APIs | Google Web Risk, VirusTotal |
| Threat Intelligence | OpenPhish, RDAP |
| Behavioral Analysis | Stylometry, Statistical Analysis |
| Data Formats | CSV, JSON, TXT |

## System Architecture

    User Input
        |
        v
    Web Application
        |
        v
    Node.js Backend
        |
        +-- Threat Intelligence and URL Checks
        |       +-- Google Web Risk
        |       +-- VirusTotal
        |       +-- OpenPhish
        |       +-- RDAP
        |
        +-- Java / Weka ML Module
        |       +-- Random Forest
        |       +-- KNN
        |
        +-- Python AI Backend
                +-- LangChain
                +-- Ollama / Llama 3.2
                +-- Style Guard Engine
        |
        v
    Security Assessment and Recommendations

## Dataset

The repository includes a manually written seed dataset
containing 41 labelled English and Arabic messages:

- 21 legitimate messages.
- 20 scam messages.

The seed dataset is intended for pipeline testing, not
production-grade model training or performance evaluation.

Suggested datasets for future development include:

- UCI SMS Spam Collection.
- Public phishing and smishing datasets from Kaggle.
- Relevant datasets from Mendeley Data.

These external datasets are not included in this repository.

## Security and Privacy

- API credentials are intended to remain server-side.
- Local Ollama inference.
- Consent-based communication profiling.
- Submitted suspicious URLs are not directly opened by the backend.
- Request rate limiting and result caching.
- Untrusted message handling instructions for the AI model.
- No persistent database storage of imported WhatsApp conversations.

## Installation

### Prerequisites

- Node.js 18 or newer.
- Python.
- Ollama.
- Java JDK 17 or newer (for the ML module).
- Weka (for the ML module).

### 1. Download the AI model

    ollama pull llama3.2

### 2. Configure the Python environment (Windows)

    cd ai-backend
    python -m venv .venv
    .venv\Scripts\python.exe -m pip install langchain langchain-ollama

### 3. Start the AI backend

Run ai-backend/START_AI.cmd.

### 4. Start the web application

Run START_SIDQ.cmd from the project root.

Alternatively:

    node server.js

Open http://localhost:3000 in your browser.

Google Web Risk and VirusTotal require optional API keys.
Configure these locally in a .env file.
Never publish your actual API credentials.

For machine learning setup and training, refer to
[ML Documentation](ml/ML_README.md).

## Current Limitations

- SIDQ is an academic cybersecurity prototype.
- Machine learning training is required before classifier use.
- No validated model accuracy is currently claimed.
- Writing-style deviations do not prove sender impersonation.
- Screenshot OCR and organization verification are partially simulated.
- WhatsApp monitoring is not automatic.
- AI assessments and threat intelligence results cannot guarantee safety.

## Future Development

- Larger multilingual cybersecurity datasets.
- Improved Arabic and Arabizi scam detection.
- Validated machine learning performance.
- Enhanced phishing and financial fraud detection.
- Real-time threat intelligence improvements.
- Production-grade security and privacy testing.

## Project Domains

Cybersecurity | Artificial Intelligence | Machine Learning |
Natural Language Processing | Threat Intelligence |
Phishing Detection | Digital Trust | Social Engineering

## Disclaimer

This project is intended for educational and cybersecurity
research purposes. It provides security indicators and
recommendations, not definitive proof of fraud or identity.
Always independently verify suspicious communications.
