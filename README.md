# 🧾 Tax Invoice Generator

A web application to create, edit, and download GST Tax Invoices as PDF — built with the MERN stack.

---

## ✨ Features

- Click any field on the invoice to edit it directly
- Live preview of the invoice
- Switch between Edit and Preview mode without losing changes
- Download invoice as PDF (A4)
- Supports both IGST and CGST + SGST tax types
- Auto-calculates tax, totals, and amount in words (Indian format)
- Add or remove multiple items

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| PDF Generation | Puppeteer |
| HTTP Requests | Axios |

---

## 📁 Project Structure

```
tax-invoice-app/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── routes/
│       └── invoice.js
└── frontend/
    ├── package.json
    └── src/
        ├── App.js
        ├── index.js
        ├── components/
        │   ├── InvoiceEditor.js
        │   └── InvoicePreview.js
        └── styles/
            └── invoice.css
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or above → https://nodejs.org

### 1. Clone the repository
```bash
git clone https://github.com/your-username/tax-invoice-app.git
cd tax-invoice-app
```

### 2. Setup Backend
```bash
cd backend
npm install
node server.js
```
Backend runs on **http://localhost:5000**

### 3. Setup Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm start
```
Frontend runs on **http://localhost:3000**

---

## 📖 How to Use

1. Open **http://localhost:3000** in your browser
2. You will see the invoice with all fields pre-filled
3. **Click any field** to edit it directly on the invoice
4. Switch to **Preview & Download** tab to see the clean invoice
5. Click **Download PDF** to save the invoice as a PDF file

---

## ⚙️ Environment

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| PDF Endpoint | http://localhost:5000/api/invoice/generate-pdf |

---

## 📌 Notes

- Data is stored in browser memory only — refreshing the page resets the form
- Both terminals (backend + frontend) must be running at the same time
- Puppeteer downloads a Chrome browser on first `npm install` — this is normal

---

## 📄 License

MIT
