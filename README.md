# PDFly Frontend — README.md

```md
# PDFly Frontend

React/Vite frontend for PDFly, a modern PDF tools web application.

The frontend is responsible for:

- browser-side PDF processing
- PDF editing UI
- uploads
- annotations
- signatures
- lightweight PDF operations

---

# Technologies Used

## Core Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Router
- Framer Motion

## PDF Libraries

- pdf-lib
- PDF.js

## UI Libraries

- Lucide React
- Framer Motion

---

# Main Features

## Browser-side PDF Tools

These tools run fully in the browser:

- Merge PDF
- Split PDF
- Image to PDF
- Rotate pages
- Add images
- Add text
- Sticky notes
- Draw annotations
- Shapes
- Signatures

## Backend-connected Tools

These tools connect to the Spring Boot backend:

- Compress PDF
- OCR
- PDF to image conversion
- Password protection

---

# PDF Editor Features

The editor supports:

- text annotations
- sticky notes
- free drawing
- highlights
- shapes
- signatures
- image placement
- resize
- drag & drop movement
- page rotation

---

# Browser-side Processing Philosophy

The frontend was intentionally designed to process as much as possible directly in the browser.

Benefits:

- lower hosting costs
- faster operations
- better privacy
- reduced backend load
- scalable architecture

---

# PDF Libraries

## pdf-lib

Used for:

- merge PDFs
- split PDFs
- image to PDF
- page manipulation
- browser-side processing

## PDF.js

Used for:

- rendering PDF pages
- PDF editor previews
- page navigation

---

# State Management

The project uses Zustand for:

- uploaded file state
- toast notifications
- editor state
- global UI state

---

# Local Development

## Install Dependencies

```bash
npm install
````

## Run Development Server

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# Production Build

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

---

# Environment Variables

## Local Development

```env
VITE_API_URL=http://localhost:8080
```

## Production

```env
VITE_API_URL=https://pdfly-backend.whitesky-81dfccf0.northeurope.azurecontainerapps.io
```

---

# Frontend Deployment

Recommended deployment:

* Azure Static Web Apps

The frontend communicates with the backend through REST APIs.

---

# Project Structure

```txt
src/
├─ components/
│  ├─ editor/
│  ├─ layout/
│  └─ ui/
├─ lib/
│  └─ pdfUtils.ts
├─ pages/
│  ├─ ToolPage.tsx
│  └─ EditorPage.tsx
├─ services/
│  ├─ pdfApi.ts
│  └─ fileHelpers.ts
└─ store/
   └─ usePdflyStore.ts
```

---

# UI / Design

The UI focuses on:

* modern minimal design
* smooth animations
* lightweight interactions
* responsive layout
* clean editor experience

Built using:

* Tailwind CSS
* Framer Motion
* Lucide icons

---

# Architecture Overview

```txt
Frontend (React/Vite)
↓
Browser-side PDF processing
↓
Backend API (Spring Boot)
↓
Docker Container
↓
Azure Container Apps
```

---

# Future Improvements

Potential future improvements:

* authentication
* Stripe subscriptions
* cloud storage
* AI summarization
* collaborative editing
* PDF to DOCX conversion
* analytics
* ads integration
* multi-language support

---

# Project Goal

PDFly aims to provide:

* fast PDF tools
* low-cost infrastructure
* browser-first architecture
* scalable cloud deployment
* modern editing experience

while minimizing backend resource usage whenever possible.

```