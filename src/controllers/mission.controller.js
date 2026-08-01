import { Router } from 'express';
import { missionService } from '../services/index.js';
import { getErrorMessage } from '../utils/errors.util.js';
import { missionSchema } from '../schemas/mission.schema.js';
import { getSelectOptions } from '../utils/views.util.js';
import { isAuthenticated } from '../midlewares/auth.midleware.js';

const missionController = Router();

missionController.get('/create', isAuthenticated, async (req, res) => {
    const destinationOptions = getSelectOptions();
    res.render('mission/create', { destinationOptions });
});


missionController.post('/create', isAuthenticated, async (req, res) => {
    const userId = req.user.id
    try {
        const missionData = missionSchema.parse(req.body);
        
        await missionService.create({ ...missionData, userId });
        
        res.redirect('/missions/dashboard');
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        const destinationOptions = getSelectOptions(req.body.destination);
        res.status(400).render('mission/create', { error: errorMessage, data: req.body, destinationOptions });
    }
});

missionController.get('/dashboard', async (req, res) => {
    try {
        const missions = await missionService.findAll();
        res.render('mission/dashboard', { missions });
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(500).json({ message: errorMessage });
    }
});

missionController.get('/:missionId', async (req, res) => {
    const missionId = req.params.missionId;

    try {
        const mission = await missionService.findById(missionId);

        if (!mission) {
            return res.status(404).render('404', { message: 'Mission not found' });
        }

        const isOwner = req?.user?.id === mission.owner.id;
        const isSupporter = req?.user?.id && mission.supportList.some(supporter => supporter.id === req.user.id);

        res.render('mission/details', { mission, isOwner, isSupporter });
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(500).json({ message: errorMessage });
    }
});

missionController.get('/edit/:missionId', isAuthenticated, async (req, res) => {
    const missionId = req.params.missionId;

    try {
        const mission = await missionService.findById(missionId);

        if (!mission) {
            return res.status(404).render('404', { message: 'Mission not found' });
        }

        if (req.user.id !== mission.owner.id) {
            return res.status(403).render('404', { message: 'You are not authorized to edit this mission' });
        }

        const destinationOptions = getSelectOptions(mission.destination);
        res.render('mission/edit', { mission, destinationOptions });
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(500).json({ message: errorMessage });
    }
});

missionController.post('/edit/:missionId', isAuthenticated, async (req, res) => {
    const missionId = req.params.missionId;
    const userId = req.user.id;

    try {
        const missionData = missionSchema.parse(req.body);
        await missionService.updateById(missionId, userId, missionData);
        res.redirect(`/missions/${missionId}`);
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        const destinationOptions = getSelectOptions(req.body.destination);
        res.status(400).render('mission/edit', { error: errorMessage, mission: req.body, destinationOptions });
    }
});

missionController.get('/delete/:missionId', isAuthenticated, async (req, res) => {
    const missionId = req.params.missionId;
    const userId = req.user.id;

    try {
        await missionService.deleteById(missionId, userId);
        res.redirect('/missions/dashboard');
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).json({ message: errorMessage });
    }
});

missionController.get('/support/:missionId', isAuthenticated, async (req, res) => {
    const missionId = req.params.missionId;
    const userId = req.user.id;

    try {
        await missionService.supportMission(missionId, userId);
        res.redirect(`/missions/${missionId}`);
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).json({ message: errorMessage });
    }
});

export default missionController;