import * as z from 'zod';

export const getErrorMessage = (error) => {
    if (error.name === 'ZodError') {
        const errors = z.flattenError(error).fieldErrors;
        const errorMessages = Object.values(errors).flat().at(0);
        return errorMessages;
    } else if (error.name === 'PrismaClientKnownRequestError') {
        if (error.code === 'P2002') {
            return 'Username with this email already exists.';
        } else {
            return 'A database error occurred.';
        }
    } else {
        console.log('Unknown error:', error);
        return error.message || 'An unknown error occurred.';
    }
};