import { Router } from 'express';
import homeController from './controllers/home.controller.js';
import userController from './controllers/user.controller.js';
import missionController from './controllers/mission.controller.js';
import apiController from './controllers/api.controller.js';

const router = Router();

router.use('/', homeController);
router.use('/user', userController);
router.use('/missions', missionController);

router.use('/api', apiController);

router.use('*name', (req, res) => {
    res.status(404).render('404');
});

export default router;