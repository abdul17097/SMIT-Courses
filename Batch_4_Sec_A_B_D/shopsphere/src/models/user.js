import mongoose from 'mongoose';


const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: {
            type: String, required: true, unique: true, lowercase: true,
            trim: true
        },
        password: { type: String, required: true, minlength: 6, select: false },
        role: {
            type: String, enum: ['buyer', 'seller', 'admin'], default:
                'buyer'
        },
        storeName: { type: String, trim: true },
        // sellers only
        isApproved: { type: Boolean, default: false },  // sellers wait for admin
        isBlocked: { type: Boolean, default: false },
        refreshToken: { type: String, select: false },  // hash of the current refresh token
    },
    { timestamps: true }
);






export const User = mongoose.model("users", userSchema) 