import mongoose, { Schema, Document } from "mongoose";

// ─── InvoiceLine Sub-document ─────────────────────────────────────
export interface IInvoiceLine {
    description: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
}

const InvoiceLineSchema = new Schema<IInvoiceLine>(
    {
        description: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
        unitPrice: { type: Number, required: true, min: 0 },
        lineTotal: { type: Number, required: true, min: 0 },
    },
    { _id: true }
);

// ─── Payment Sub-document ─────────────────────────────────────────
export interface IPayment {
    amount: number;
    paymentDate: Date;
}

const PaymentSchema = new Schema<IPayment>(
    {
        amount: { type: Number, required: true, min: 0.01 },
        paymentDate: { type: Date, default: Date.now },
    },
    { _id: true }
);

// ─── Invoice Document ─────────────────────────────────────────────
export interface IInvoice extends Document {
    invoiceNumber: string;
    customerName: string;
    issueDate: Date;
    dueDate: Date;
    status: "DRAFT" | "PAID";
    total: number;
    amountPaid: number;
    balanceDue: number;
    isArchived: boolean;
    lineItems: IInvoiceLine[];
    payments: IPayment[];
    createdAt: Date;
    updatedAt: Date;
}

const InvoiceSchema = new Schema<IInvoice>(
    {
        invoiceNumber: { type: String, required: true, unique: true },
        customerName: { type: String, required: true },
        issueDate: { type: Date, default: Date.now },
        dueDate: { type: Date, required: true },
        status: {
            type: String,
            enum: ["DRAFT", "PAID"],
            default: "DRAFT",
        },
        total: { type: Number, default: 0 },
        amountPaid: { type: Number, default: 0 },
        balanceDue: { type: Number, default: 0 },
        isArchived: { type: Boolean, default: false },
        lineItems: [InvoiceLineSchema],
        payments: [PaymentSchema],
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (_doc: any, ret: Record<string, any>) => {
                ret.id = ret._id;
                delete ret.__v;
                return ret;
            },
        },
    }
);

export const Invoice = mongoose.model<IInvoice>("Invoice", InvoiceSchema);
