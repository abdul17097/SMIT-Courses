import mongoose from 'mongoose';


const orderSchema = new mongoose.Schema(
    {
        checkout: {
            type: mongoose.Schema.Types.ObjectId, ref: 'checkouts', required: true
        },
        buyer: {
            type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true
        },
        items: [
            {
                product: { type: mongoose.Schema.Types.ObjectId, ref: 'products' },
                name: String,
                price: Number,
                quantity: { type: Number, min: 1 },
            },
        ],
        totalAmount: { type: Number, required: true },
        status: {
            type: String,
            enum: ['pending', 'shipped', 'delivered', 'cancelled'],
            default: 'pending',
        },
        trackingNumber: { type: String, default: '' },
    },
    { timestamps: true }
);
export default mongoose.model('orders', orderSchema);
