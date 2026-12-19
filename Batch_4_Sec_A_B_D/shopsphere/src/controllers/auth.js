import jwt from "jsonwebtoken";
import crypto from 'crypto';
import bcrypt from "bcryptjs";
import { User } from "../models/user.js"

const isProd = process.env.NODE_ENV === 'production';

export const cookieBase = {
    httpOnly: true, secure: isProd, sameSite: 'lax'
};


export const hashToken = (token) =>
    crypto.createHash('sha256').update(token).digest('hex');


export const sendAuthCookies = async (res, user) => {
    const accessToken = jwt.sign({ id: user._id, role: user.role },
        process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });


    const refreshToken = jwt.sign({ id: user._id },
        process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });


    user.refreshToken = hashToken(refreshToken); // never store the real token
    await user.save();
    res.cookie('accessToken', accessToken, {
        ...cookieBase, maxAge: 15 * 60 *
            1000
    });
    res.cookie('refreshToken', refreshToken, {
        ...refreshCookie, maxAge: 7 * 24
            * 60 * 60 * 1000
    });
}




export const refreshCookie = { ...cookieBase, path: '/api/auth' };


export const signup = async (req, res) => {
    try {
        const { name, email, password, storeName, role } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "Email already registered" });
        }

        if (role === "seller" && !storeName) {
            return res.status(400).json({ message: "Store name is required for sellers" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            storeName: role === "seller" ? storeName : undefined,
        });

        await sendAuthCookies(res, user);

        res.status(201).json({
            message: "Signup successful",
            user: { id: user._id, name: user.name, email: user.email, role: user.role },
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        if (user.isBlocked) {
            return res.status(403).json({ message: "Your account has been blocked" });
        }

        await sendAuthCookies(res, user);

        res.json({
            message: "Login successful",
            user: { id: user._id, name: user.name, email: user.email, role: user.role },
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}

export const refresh = async (req, res) => {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ message: 'Please log in' });
    try {
        const { id } = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
        const user = await User.findById(id).select('+refreshToken');
        // the token must match the one we saved last time
        if (!user || user.isBlocked || user.refreshToken !== hashToken(token)) {
            return res.status(401).json({ message: 'Please log in again' });
        }
        await sendAuthCookies(res, user); // new access + new refresh token 
        (rotation)
        res.json({ message: 'Session refreshed' });
    } catch {
        res.status(401).json({ message: 'Please log in again' });
    }
};



export const logout = async (req, res) => {
    const token = req.cookies.refreshToken;

    if (token) {
        await User.updateOne({ refreshToken: hashToken(token) }, {
            $unset: {
                refreshToken: 1
            }
        });
    }
    res.clearCookie('accessToken', cookieBase);
    res.clearCookie('refreshToken', refreshCookie);
    res.json({ message: 'Logged out' });
}