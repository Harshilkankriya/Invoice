import { Router, Request, Response, NextFunction } from "express";
import { z } from "zod";
import { Invoice } from "../models/Invoice";
import { AppError } from "../middleware/errorHandler";

const router = Router();

// ─── Validation Schemas ───────────────────────────────────────────
const paymentSchema = z.object({
    amount: z
        .number()
        .positive("Payment amount must be greater than 0")
        .finite("Payment amount must be a finite number"),
});

const invoiceIdSchema = z.object({
    invoiceId: z.string().min(1, "Invoice ID is required"),
});

// ─── Helper: wrap async route handlers ────────────────────────────
const asyncHandler =
    (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
        (req: Request, res: Response, next: NextFunction) =>
            fn(req, res, next).catch(next);

// ─── Helper: safely get param as string ───────────────────────────
function getParam(params: Record<string, any>, key: string): string {
    const val = params[key];
    if (Array.isArray(val)) return val[0] || "";
    return val || "";
}

// ─── GET /api/invoices/:id ────────────────────────────────────────
router.get(
    "/:id",
    asyncHandler(async (req: Request, res: Response) => {
        const id = getParam(req.params, "id");

        const invoice = await Invoice.findById(id);

        if (!invoice) {
            throw new AppError("Invoice not found", 404);
        }

        res.json({
            success: true,
            data: invoice,
        });
    })
);

// ─── GET /api/invoices (list all) ─────────────────────────────────
router.get(
    "/",
    asyncHandler(async (_req: Request, res: Response) => {
        const invoices = await Invoice.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            data: invoices,
        });
    })
);

// ─── POST /api/invoices/:id/payments ──────────────────────────────
router.post(
    "/:id/payments",
    asyncHandler(async (req: Request, res: Response) => {
        const id = getParam(req.params, "id");

        // Validate body
        const parsed = paymentSchema.safeParse(req.body);
        if (!parsed.success) {
            throw new AppError(parsed.error.errors[0].message, 400);
        }

        const { amount } = parsed.data;

        // Fetch invoice
        const invoice = await Invoice.findById(id);

        if (!invoice) {
            throw new AppError("Invoice not found", 404);
        }

        const balanceDue = invoice.balanceDue;

        // Validate no overpayment
        if (amount > balanceDue) {
            throw new AppError(
                `Payment amount ($${amount.toFixed(2)}) exceeds balance due ($${balanceDue.toFixed(2)})`,
                400
            );
        }

        // Calculate new values
        const newAmountPaid = invoice.amountPaid + amount;
        const newBalanceDue = balanceDue - amount;
        const newStatus = newBalanceDue === 0 ? "PAID" : invoice.status;

        // Add payment and update invoice atomically
        invoice.payments.push({
            amount,
            paymentDate: new Date(),
        });
        invoice.amountPaid = newAmountPaid;
        invoice.balanceDue = newBalanceDue;
        invoice.status = newStatus;

        await invoice.save();

        res.status(201).json({
            success: true,
            message: `Payment of $${amount.toFixed(2)} recorded successfully`,
            data: invoice,
        });
    })
);

// ─── POST /api/invoices/archive ───────────────────────────────────
router.post(
    "/archive",
    asyncHandler(async (req: Request, res: Response) => {
        const parsed = invoiceIdSchema.safeParse(req.body);
        if (!parsed.success) {
            throw new AppError(parsed.error.errors[0].message, 400);
        }

        const { invoiceId } = parsed.data;

        const invoice = await Invoice.findByIdAndUpdate(
            invoiceId,
            { isArchived: true },
            { new: true }
        );

        if (!invoice) {
            throw new AppError("Invoice not found", 404);
        }

        res.json({
            success: true,
            message: "Invoice archived successfully",
            data: invoice,
        });
    })
);

// ─── POST /api/invoices/restore ───────────────────────────────────
router.post(
    "/restore",
    asyncHandler(async (req: Request, res: Response) => {
        const parsed = invoiceIdSchema.safeParse(req.body);
        if (!parsed.success) {
            throw new AppError(parsed.error.errors[0].message, 400);
        }

        const { invoiceId } = parsed.data;

        const invoice = await Invoice.findByIdAndUpdate(
            invoiceId,
            { isArchived: false },
            { new: true }
        );

        if (!invoice) {
            throw new AppError("Invoice not found", 404);
        }

        res.json({
            success: true,
            message: "Invoice restored successfully",
            data: invoice,
        });
    })
);

export default router;
