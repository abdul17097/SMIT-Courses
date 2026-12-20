import jwt from "jsonwebtoken";
import { User } from "../models/user.js";


export const protect = async (req, res, next) => {
    const token = req.cookies.accessToken;

    if (!token) return res.status(401).json({ message: 'Please log in' });

    try {
        const { id } = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        const user = await User.findById(id);

        if (!user) return res.status(401).json({ message: 'Please log in' });

        if (user.isBlocked) return res.status(403).json({
            message: 'Your account is blocked'
        });
        req.user = user;
        next();

    } catch {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}


// allowRoles('buyer', 'seller')


export const allowRoles = (...roles) => (req, res, next) => {

    if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            message: 'You are not allowed to do this'
        });
    }
    next();
};


// Extra check for sellers: approved by admin?
export const approvedSeller = (req, res, next) => {
    if (!req.user.isApproved) {
        return res.status(403).json({ message: 'Waiting for admin approval' });
    }
    next();
};


