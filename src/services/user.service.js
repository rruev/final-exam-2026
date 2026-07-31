import { prisma } from '../lib/prisma';
import bcrypt from 'bcrypt';

export const create = async (userData) => {
    const user = await prisma.user.create({
        data: userData,
    });

    return user;
};

export const login = async (userData) => {
    const user = await prisma.user.findUnique({
        where: { email: userData.email },
    });

    if (!user) {
        throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(userData.password, user.password);
    
    if (!isPasswordValid) {
        throw new Error('Invalid email or password');
    }

    return user;
};