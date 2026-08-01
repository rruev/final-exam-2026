import { Router } from 'express';
import { missionService } from '../services/';

const homeController = Router();

homeController.get('/', async (req, res) => {
    const missions = await missionService.findAll({ limit: 3});
    res.render('home', { missions });
});

export default homeController;