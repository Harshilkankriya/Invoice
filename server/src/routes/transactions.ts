import express from 'express';
import Transaction from '../models/Transaction';
import User from '../models/User';

const router = express.Router();

// GET all transactions
router.get('/', async (req, res, next) => {
    try {
        const { type, search } = req.query;

        // For now, get the first user as a placeholder since auth isn't setup
        let defaultUser = await User.findOne();
        if (!defaultUser) {
            return res.status(404).json({ message: "Default user not found. Please run seed." });
        }

        const query: any = { userId: defaultUser._id };

        // Filter by type
        if (type && type !== 'All') {
            query.type = (type as string).toLowerCase(); // matches 'income' | 'expense'
        }

        // Filter by search text
        if (search) {
            query.$or = [
                { title: { $regex: search as string, $options: 'i' } },
                { subtitle: { $regex: search as string, $options: 'i' } }
            ];
        }

        const transactions = await Transaction.find(query).sort({ date: -1 });
        res.json(transactions);
    } catch (error) {
        next(error);
    }
});

// GET transaction by ID
router.get('/:id', async (req, res, next) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
        res.json(transaction);
    } catch (error) {
        next(error);
    }
});

export default router;
