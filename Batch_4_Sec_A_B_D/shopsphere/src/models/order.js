const orderSchema = new mongoose.Schema(
    {
        buyer: {
            type: mongoose.Schema.Types.ObjectId, ref: 'users', required:
                true
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId, ref: 'users', required:
                true
        },
        items: [
            {
                product: { type: mongoose.Schema.Types.ObjectId, ref: 'products' },
                name: String,
                price: Number,
                // copy of the name at order time
                // copy of the price at order time
                quantity: { type: Number, min: 1 },
            },
        ],
        shippingAddress: {
            fullName: { type: String, required: true },
            phone: { type: String, required: true },
            address: { type: String, required: true },
            city: { type: String, required: true },
        },
        totalAmount: { type: Number, required: true },
        paymentMethod: { type: String, default: 'COD' },
        status: {
            type: String,
            enum: ['pending', 'shipped', 'delivered', 'cancelled'],
            default: 'pending',
        },
    },
    { timestamps: true }
);
export default mongoose.model('orders', orderSchema);