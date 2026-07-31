import { prisma } from '../lib/prisma';

export const create = async (productData) => {
    const product = await prisma.product.create({
        data: productData,
    });

    return product;
};

export const findAll = async () => {
    const products = await prisma.product.findMany();

    return products;
};

export const findById = async (id) => {
    const product = await prisma.product.findUnique({
        where: { id },
    });

    return product;
};

export const updateById = async (id, userId, productData) => {
    const updatedProduct = await prisma.product.update({
        where: { id, userId },
        data: productData,
    });

    return updatedProduct;
};

export const deleteById = async (id, userId) => {
    await prisma.product.delete({
        where: { id, userId },
    });
};