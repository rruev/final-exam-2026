import * as z from 'zod';

export const missionSchema = z.object({
    name: z.string().min(3, { message: 'Mission name must be at least 3 characters long' }),
    type: z.string().min(5, { message: 'Mission type must be at least 5 characters long' }),
    destination: z.enum(['Moon', 'Mars', 'Earth Orbit', 'Jupiter', 'Deep Space'], { message: 'Invalid destination' }),
    imageUrl: z.string().url({ message: 'Invalid image URL' }),
    crew: z.coerce.number().int().nonnegative({ message: 'Crew must be a non-negative value' }),
    launchDate: z.string().min(1, { message: 'Launch date is required' }),
    duration: z.string().min(2, { message: 'Duration should be at least 2 characters long' }),
    description: z.string().min(10, { message: 'Mission description must be at least 10 characters long' }),
});