import mongoose, { Document, Schema } from 'mongoose';

export interface ITransaction extends Document {
    userId: mongoose.Types.ObjectId;
    type: 'income' | 'expense';
    title: string;
    subtitle?: string;
    amount: number;
    status: 'Completed' | 'Pending' | 'Processing';
    date: Date;
    icon?: string;
}

const TransactionSchema: Schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['income', 'expense'],
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        trim: true
    },
    amount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['Completed', 'Pending', 'Processing'],
        default: 'Completed'
    },
    date: {
        type: Date,
        default: Date.now,
        required: true
    },
    icon: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

// Index to optimize querying by user and date
TransactionSchema.index({ userId: 1, date: -1 });

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
