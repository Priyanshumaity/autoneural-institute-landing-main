# AutoNeural Institute of Technology (AIT) Platform

Full-stack web platform for **AutoNeural Institute of Technology** built with a **Next.js (JavaScript & React JSX)** frontend and a **Python Django + Django REST Framework** backend.

## Quick Start

1. Install Python dependencies (already configured in `backend/.venv`) and JavaScript dependencies:
   ```bash
   npm install
   ```
2. Run migrations, seed default AIT data, and launch both Django (`127.0.0.1:8001`) and Next.js (`0.0.0.0:3000`):
   ```bash
   npm run dev
   ```
3. Run tests and verification checks:
   ```bash
   npm run lint
   npm test
   npm run build
   ```

See `docs/ARCHITECTURE.md` and `docs/API.md` for architecture and API details.
