import express from 'express';
import { Invoice } from '../models/Invoice';
import Transaction from '../models/Transaction';
import User from '../models/User';

const router = express.Router();

router.get('/metrics', async (req, res, next) => {
    try {
        // Find default user
        const defaultUser = await User.findOne();
        if (!defaultUser) {
            return res.status(404).json({ message: "Default user not found. Please run seed." });
        }

        // Get this month's start/end dates for comparisons
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        // Revenue (all paid incomes over all time)
        const incomeTransactions = await Transaction.find({ userId: defaultUser._id, type: 'income', status: 'Completed' });
        const totalRevenue = incomeTransactions.reduce((acc, curr) => acc + curr.amount, 0);

        // Paid this Month (paid incomes this month)
        const thisMonthIncome = await Transaction.find({
            userId: defaultUser._id,
            type: 'income',
            status: 'Completed',
            date: { $gte: startOfMonth, $lte: endOfMonth }
        });
        const paidThisMonth = thisMonthIncome.reduce((acc, curr) => acc + curr.amount, 0);

        // Outstanding (unpaid invoices)
        const invoices = await Invoice.find();
        let outstanding = 0;
        let activeClients = new Set();
        let activeInvoices = 0;

        invoices.forEach((inv: any) => {
            if (inv.status !== 'Paid' && inv.status !== 'Draft') {
                outstanding += inv.total;
            }
            if (inv.status === 'Sent' || inv.status === 'Overdue') {
                activeInvoices++;
            }
            if (inv.billTo?.name) {
                activeClients.add(inv.billTo.name.toLowerCase());
            }
        });

        res.json({
            totalRevenue,
            outstanding,
            paidThisMonth,
            activeClients: activeClients.size,
            activeInvoices
        });

    } catch (error) {
        next(error);
    }
});

router.get('/chart', async (req, res, next) => {
    try {
        const defaultUser = await User.findOne();
        if (!defaultUser) {
            return res.status(404).json({ message: "Default user not found." });
        }

        // Aggregate income by month for the current year
        const currentYear = new Date().getFullYear();
        const startOfYear = new Date(currentYear, 0, 1);
        const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59);

        const data = await Transaction.aggregate([
            {
                $match: {
                    userId: defaultUser._id,
                    type: 'income',
                    status: 'Completed',
                    date: { $gte: startOfYear, $lte: endOfYear }
                }
            },
            {
                $group: {
                    _id: { $month: "$date" },
                    total: { $sum: "$amount" }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Format into 12 months array (Jan = index 0)
        const monthlyData = new Array(12).fill(0);
        data.forEach(item => {
            monthlyData[item._id - 1] = item.total;
        });

        res.json(monthlyData);
    } catch (error) {
        next(error);
    }
});

export default router;
