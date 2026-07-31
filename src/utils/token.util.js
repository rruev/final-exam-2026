import jwt from 'jsonwebtoken';

export const generateAuthToken = (user) => {
    const payload = {
        id: user._id,
        email: user.email,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    return token;
}

export const verifyToken = (token) => {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    return decodedToken;
}