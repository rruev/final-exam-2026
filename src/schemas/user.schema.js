import * as z from 'zod';
import bcrypt from 'bcrypt';

export const userSchema = z.object({
    email: z.string().email({ message: 'Invalid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
    confirmPassword: z.string().min(6, { message: 'Confirm Password must be at least 6 characters long' }),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
}).transform(async ({ password, confirmPassword, ...data }) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return { ...data, password: hashedPassword };
});