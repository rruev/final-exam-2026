import { verifyToken } from '../utils/token.util';

export const authMiddleware = (req, res, next) => {
    const token = req.cookies["auth_token"];

    if (!token) {
        return next();
    }

    try {
        const decodedToken = verifyToken(token);
        req.user = decodedToken;
        req.locals.user = decodedToken;
    } catch (err) {
        res.clearCookie("auth_token");
        return res.redirect('/user/login');
    }
    next();
};

export const isAuthenticated = (req, res, next) => {
    if (!req.user) {
        return res.redirect('/user/login');
    }
    next();
};

export const isGuest = (req, res, next) => {
    if (req.user) {
        return res.redirect('/');
    }
    next();
};