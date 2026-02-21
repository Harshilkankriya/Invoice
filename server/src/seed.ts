import mongoose from "mongoose";
import dotenv from "dotenv";
import { Invoice } from "./models/Invoice";
import User from "./models/User";
import Transaction from "./models/Transaction";

dotenv.config();

async function seed() {
    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/invoice_db";

    await mongoose.connect(uri);
    console.log("📦 Connected to MongoDB");

    // Clean existing data
    await Invoice.deleteMany({});
    await User.deleteMany({});
    await Transaction.deleteMany({});

    // Seed default user
    const defaultUser = await User.create({
        name: "Demo Admin",
        email: "admin@demo.com",
        defaultCurrency: "USD",
        availableBalance: 94250.00
    });

    // Seed line items
    const lineItemsData = [
        { description: "Web Design", quantity: 2, unitPrice: 500, lineTotal: 1000 },
        { description: "Rebranding", quantity: 1, unitPrice: 500, lineTotal: 500 },
        {
            description: "Marketing SEO",
            quantity: 1,
            unitPrice: 500,
            lineTotal: 500,
        },
    ];

    const total = lineItemsData.reduce((sum, item) => sum + item.lineTotal, 0);
    const existingPaymentAmount = 500;
    const balanceDue = total - existingPaymentAmount;

    const invoice = await Invoice.create({
        invoiceNumber: "INV-2024-001",
        customerName: "Acme Enterprise",
        issueDate: new Date("2024-08-01"),
        dueDate: new Date("2024-08-27"),
        status: "DRAFT",
        total,
        amountPaid: existingPaymentAmount,
        balanceDue,
        isArchived: false,
        lineItems: lineItemsData,
        payments: [
            {
                amount: existingPaymentAmount,
                paymentDate: new Date("2024-08-10"),
            },
        ],
    });

    console.log("✅ Seed data created successfully!");
    console.log(`   Invoice ID: ${invoice._id}`);
    console.log(`   Invoice Number: ${invoice.invoiceNumber}`);
    console.log(`   Total: $${invoice.total}`);
    console.log(`   Amount Paid: $${invoice.amountPaid}`);
    console.log(`   Balance Due: $${invoice.balanceDue}`);
    console.log(`   Line Items: ${invoice.lineItems.length}`);
    console.log(`   Payments: ${invoice.payments.length}`);
    console.log(`   Payments: ${invoice.payments.length}`);

    // Seed Transactions
    await Transaction.insertMany([
        {
            userId: defaultUser._id,
            type: "income",
            title: "Acme Enterprise",
            subtitle: "Invoice #INV-2024-001 Payment",
            amount: 500.00,
            status: "Completed",
            date: new Date("2024-08-10"),
            icon: "A"
        },
        {
            userId: defaultUser._id,
            type: "expense",
            title: "AWS Hosting",
            subtitle: "Monthly Server Costs",
            amount: -45.00,
            status: "Completed",
            date: new Date(),
            icon: "A"
        },
        {
            userId: defaultUser._id,
            type: "expense",
            title: "Adobe Creative Cloud",
            subtitle: "Software Subscription",
            amount: -54.99,
            status: "Pending",
            date: new Date(new Date().setDate(new Date().getDate() - 1)),
            icon: "A"
        },
        {
            userId: defaultUser._id,
            type: "income",
            title: "Globex Inc",
            subtitle: "Invoice #INV-2024-082",
            amount: 1200.00,
            status: "Completed",
            date: new Date(new Date().setDate(new Date().getDate() - 2)),
            icon: "G"
        }
    ]);
    console.log("💎 Seeded Transactions & User");

    await mongoose.disconnect();
    console.log("👋 Disconnected from MongoDB");
}

seed().catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
});
