import { Router } from 'express';
import { userSchema } from '../schemas/user.schema';
import { userService } from '../services';
import { getErrorMessage } from '../utils/errors.util';
import { generateAuthToken } from '../utils/token.util';
import { isAuthenticated, isGuest } from '../midlewares/auth.midleware';

const userController = Router();

userController.get('/register', isGuest, (req, res) => {
    res.render('auth/register');
});

userController.post('/register', isGuest, async (req, res) => {
    try {
        const userData = await userSchema.parseAsync(req.body);

        const user = await userService.create(userData);

        const token = generateAuthToken(user);
        res.cookie('auth_token', token, { httpOnly: true });

        res.redirect('/');
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).render('auth/register', { error: errorMessage, data: req.body });
    }
});

userController.get('/login', isGuest, (req, res) => {
    res.render('auth/login');
});

userController.post('/login', isGuest, async (req, res) => {
    try {
        const user = await userService.login(req.body);

        const token = generateAuthToken(user);
        res.cookie('auth_token', token, { httpOnly: true });

        res.redirect('/');
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).render('auth/login', { error: errorMessage, data: req.body });
    }
});

userController.get('/logout', isAuthenticated, (req, res) => {
    res.clearCookie('auth_token');
    res.redirect('/');
});

export default userController;