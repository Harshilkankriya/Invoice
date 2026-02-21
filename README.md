# Invoice Details Module

A full-stack Invoice Details system with a clean, modern UI for viewing invoice details, managing line items, and recording payments.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + TypeScript + Tailwind CSS 4 (Vite) |
| **Backend** | Node.js + Express 4 |
| **Database** | MongoDB + Mongoose |
| **State** | TanStack React Query |
| **Validation** | Zod |

## Project Structure

```
interview/
├── server/                    # Backend
│   ├── src/
│   │   ├── index.ts           # Express + Mongoose entry point
│   │   ├── seed.ts            # Sample data seeder
│   │   ├── models/
│   │   │   └── Invoice.ts     # Mongoose Invoice model
│   │   ├── routes/
│   │   │   └── invoices.ts    # All API routes
│   │   └── middleware/
│   │       └── errorHandler.ts
│   ├── .env.example
│   └── package.json
├── client/                    # Frontend
│   ├── src/
│   │   ├── api/invoices.ts    # API client
│   │   ├── types/invoice.ts   # TypeScript types
│   │   ├── components/        # Reusable components
│   │   │   ├── StatusBadge.tsx
│   │   │   ├── InvoiceHeader.tsx
│   │   │   ├── LineItemsTable.tsx
│   │   │   ├── TotalsSection.tsx
│   │   │   ├── PaymentsList.tsx
│   │   │   ├── PaymentModal.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── pages/
│   │   │   ├── InvoiceDetail.tsx
│   │   │   └── InvoiceList.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## Prerequisites

- **Node.js** v18+
- **MongoDB** running locally (default port 27017)

## Setup Instructions

### 1. Clone & Configure

```bash
# Copy environment file
cp server/.env.example server/.env

# Edit server/.env with your MongoDB connection string if needed
# MONGODB_URI=mongodb://localhost:27017/invoice_db
```

### 2. Backend Setup

```bash
cd server
npm install

# Seed sample data
npm run seed

# Start the server (runs on http://localhost:3001)
npm run dev
```

### 3. Frontend Setup

```bash
cd client
npm install

# Start the dev server (runs on http://localhost:5173)
npm run dev
```

### 4. Open in Browser

Navigate to `http://localhost:5173` — you'll be automatically redirected to the sample invoice.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/invoice_db` |
| `PORT` | Server port | `3001` |

## API Reference

### GET `/api/invoices/:id`
Returns invoice with line items, payments, and computed totals.

### GET `/api/invoices`
Returns all invoices.

### POST `/api/invoices/:id/payments`
Records a payment. Validates `amount > 0` and `amount ≤ balanceDue`.

```json
{ "amount": 500 }
```

### POST `/api/invoices/archive`
Archives an invoice.

```json
{ "invoiceId": "<mongodb-object-id>" }
```

### POST `/api/invoices/restore`
Restores an archived invoice.

```json
{ "invoiceId": "<mongodb-object-id>" }
```

## Business Rules

- `lineTotal = quantity × unitPrice`
- `total = Σ lineTotals`
- `balanceDue = total − amountPaid`
- Overpayment is **strictly prevented**
- When `balanceDue = 0`, status auto-updates to `PAID`
- Overdue invoices (past due date, unpaid) are highlighted in red

## Features

- ✅ Full CRUD-style API with Zod validation
- ✅ Responsive design (mobile + desktop)
- ✅ Payment modal with real-time validation
- ✅ Overdue invoice highlighting
- ✅ Archive / Restore functionality
- ✅ Loading & error states
- ✅ Smooth animations & transitions
- ✅ Type-safe across the full stack
