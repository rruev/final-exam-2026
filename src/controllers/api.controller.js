import { Router } from 'express';
import { missionService } from '../services';
import { getErrorMessage } from '../utils/errors.util.js';

const apiController = Router();

apiController.get('/missions/latest', async (req, res) => {
    try {
        const latestMissions = await missionService.findAll({ limit: 3 });
        const responseData = latestMissions.map(mission => ({
            name: mission.name,
            type: mission.type,
            destination: mission.destination,
            imageUrl: mission.imageUrl,
            crew: mission.crew,
            launchDate: mission.launchDate,
            duration: mission.duration,
            description: mission.description,
            ownerEmail: mission.owner.email,
            createdAt: mission.createdAt,
    }))

        res.json(responseData);
    } catch (error) {
        const errorMessage = getErrorMessage(error);
        res.status(500).json({ message: errorMessage });
    }
});

export default apiController;