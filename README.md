# 🕉️ Sudarshan MSME CRM

**Hindi-first CRM for Indian MSMEs** — built by Sudarshan AI Labs Pvt. Ltd.

Stack: **Next.js 15** (frontend) + **Node/Express** (backend) + **Supabase** (DB/Auth) + **OpenAI GPT-4.1-mini** (Hindi AI agent)

---

## 📁 Folder Structure

```
sudarshan-msme-crm/
├── apps/
│   ├── frontend/     ← Next.js 15 (Hindi Dashboard + Voice Panel)
│   └── backend/      ← Node/Express (AI routes: /chat-crm, /voice-agent)
└── README.md
```

---

## 🚀 Quick Start

### Backend
```bash
cd apps/backend
npm install
cp .env.example .env   # fill in your keys
npm run dev            # starts on http://localhost:4000
```

### Frontend
```bash
cd apps/frontend
npm install
cp .env.local.example .env.local
npm run dev            # starts on http://localhost:3000
```

---

## 🔑 Environment Variables

### Backend (`apps/backend/.env`)
```
OPENAI_API_KEY=sk-...
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
PORT=4000
```

### Frontend (`apps/frontend/.env.local`)
```
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

---

## 🤖 AI Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/health` | GET | Server health check |
| `/chat-crm` | POST | Hindi/Hinglish text CRM agent |
| `/voice-agent` | POST | Voice-transcribed Hinglish CRM agent |

**Request body:**
```json
{ "query": "Gupta General Store ka balance kitna hai?" }
```

**Response:**
```json
{ "reply": "Gupta General Store ka total due ₹7,500 hai." }
```

---

## 🗃️ Supabase Tables

- `organizations` — Multi-tenant workspace
- `users` — Owner/Staff roles
- `customers` — Grahak (ग्राहक)
- `leads` — Sambhavit Grahak (लीड्स)
- `tasks` — Follow-up / Kaam (काम)
- `activities` — Call/WhatsApp/Visit log
- `products` — Items/Services catalog
- `invoices` + `invoice_items` — GST-ready bills
- `payments` — Bhugtaan (भुगतान)
- `expenses` — Kharch (खर्च)

---

## 🏢 Built by
**NAVA-NETRA NEURAL Sudarshan AI Labs Pvt. Ltd.**  
Founder: Sheevum Goel | Lucknow, UP, India
