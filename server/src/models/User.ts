import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    defaultCurrency: string;
    availableBalance: number;
}

const UserSchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    defaultCurrency: {
        type: String,
        default: 'USD',
    },
    availableBalance: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
