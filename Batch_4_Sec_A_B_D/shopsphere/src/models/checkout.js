import mongoose from 'mongoose';

const checkoutSchema = new mongoose.Schema(
    {
        buyer: {
            type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true
        },
        shippingAddress: {
            fullName: { type: String, required: true },
            phone: { type: String, required: true },
            address: { type: String, required: true },
            city: { type: String, required: true },
        },
        paymentMethod: { type: String, default: 'COD' },
        totalAmount: { type: Number, required: true },
    },
    { timestamps: true }
);
export default mongoose.model('checkouts', checkoutSchema);
