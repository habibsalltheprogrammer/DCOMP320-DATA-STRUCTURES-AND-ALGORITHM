# DSA – Data Stack and Algorithm

Stage 1: Dashboard foundation for the interactive learning and algorithm visualization platform.

## What is included
- Academic navy, white and gold dashboard.
- Responsive layout for desktop, tablet and mobile.
- Collapsible sidebar navigation.
- Search across the seven algorithm cards.
- Dashboard statistics and project information.
- FastAPI application shell and `/api/health` endpoint.
- Original Python source files copied from the supplied project archive into `src/`.

**Important:** The algorithm cards are currently dashboard entry points. Their interactive visualizers and live Python connections are future stages; this starter does not claim those modules are already functional.

## Requirements
- Python 3.10 or newer
- VS Code (recommended)

## Run on Windows PowerShell

1. Extract this ZIP.
2. Open the `DSA_DATA_STACK_AND_ALGORITHM` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Create a virtual environment:

   ```powershell
   python -m venv .venv
   ```

5. Activate it:

   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```

   If PowerShell blocks activation, run:

   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   ```

   Then activate the environment again.

6. Install dependencies:

   ```powershell
   pip install -r requirements.txt
   ```

7. Start the app:

   ```powershell
   uvicorn app:app --reload
   ```

8. Open **http://127.0.0.1:8000** in your browser.

## Backend check
Open **http://127.0.0.1:8000/api/health**. A JSON response with `"status": "ok"` confirms the FastAPI server is running.

## Project structure

```text
DSA_DATA_STACK_AND_ALGORITHM/
├── app.py
├── requirements.txt
├── README.md
├── PROJECT_README_ORIGINAL.md
├── src/                  # Original Python assignment files
├── templates/
│   └── index.html
└── static/
    ├── css/style.css
    ├── js/app.js
    └── assets/
```

Your original assignment project ZIP and repository have not been modified. This is a separate starter application folder.
