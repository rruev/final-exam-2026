import { Router } from 'express';
import homeController from './controllers/home.controller.js';
import userController from './controllers/user.controller.js';

const router = Router();

router.use('/', homeController);
router.use('/user', userController);

export default router;