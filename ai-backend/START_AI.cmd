@echo off
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo ERROR: Python environment not found.
  echo From this ai-backend folder, run:
  echo python -m venv .venv
  echo .venv\Scripts\python.exe -m pip install langchain langchain-ollama
  pause
  exit /b 1
)
echo Starting SIDQ local AI server using Llama 3.2...
".venv\Scripts\python.exe" ai_server.py
echo AI server stopped.
pause
