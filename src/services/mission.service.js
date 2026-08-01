import { prisma } from '../lib/prisma';

export const create = async (missionData) => {
    const mission = await prisma.mission.create({
        data: missionData,
    });

    return mission;
};

export const findAll = async (filter) => {
    const missions = await prisma.mission.findMany({
        orderBy: {
            createdAt: 'desc',
        },
        take: filter?.limit || undefined,
        include: {
            owner: {
                select: {
                    email: true,
                }
            }
        }
    });

    return missions;
};

export const findById = async (id) => {
    const mission = await prisma.mission.findUnique({
        where: { id },
        include: {
            owner: {
                select: {
                    id: true,
                    email: true,
                },
            },
            supportList: {
                select: {
                    id: true,
                }
            }
        }
    });

    return mission;
};

export const updateById = async (id, userId, missionData) => {
    const updatedMission = await prisma.mission.update({
        where: { id, userId },
        data: missionData,
    });

    return updatedMission;
};

export const deleteById = async (id, userId) => {
    await prisma.mission.delete({
        where: { id, userId },
    });
};

export const supportMission = async (missionId, userId) => {
    return await prisma.mission.update({
        where: { id: missionId, userId: { not: userId } },
        data: {
            supportList: {
                connect: { id: userId },
            },
        },
    });
};