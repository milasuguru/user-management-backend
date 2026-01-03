import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const findUserByEmail = async (email: string) => {
    return await prisma.user.findUnique({ where: { email } });
};

export const createUser = async (data: any) => {
    return await prisma.user.create({ data });
};

export const findAllUsers = async () => {
    return await prisma.user.findMany();
};

export const findUserById = async (id: number) => {
    return await prisma.user.findUnique({ where: { id } });
};

export const updateStatus = async (id: number, isActive: boolean) => {
    return await prisma.user.update({
        where: { id },
        data: { isActive }
    });
};