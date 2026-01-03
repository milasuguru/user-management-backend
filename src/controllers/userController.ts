import { type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
// @ts-ignore
import { SECRET_KEY } from '../middlewares/auth';
// @ts-ignore
import * as userService from '../services/userService';

export const register = async (req: Request, res: Response) => {
    try {
        const { fullName, email, password, birthDate, role } = req.body;
        
        const user = await userService.createUser({
            fullName,
            email,
            password,
            birthDate: new Date(birthDate), 
            role: role || 'USER',
            isActive: true
        });
        
        res.status(201).json(user);
    } catch (e) {
        console.error(e); 
        res.status(400).json({ error: "Email уже зарегистрирован или данные некорректны" });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const user = await userService.findUserByEmail(email);

        if (!user || user.password !== password) {
            return res.status(401).json({ error: "Неверный email или пароль" });
        }

        if (!user.isActive) {
            return res.status(403).json({ error: "Ваш аккаунт заблокирован" });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1d' });
        res.json({ token, user });
    } catch (e) {
        res.status(500).json({ error: "Ошибка сервера при входе" });
    }
};

export const getUserById = async (req: any, res: Response) => {
    try {
        const targetId = parseInt(req.params.id);
        
        if (!req.user || (req.user.role !== 'ADMIN' && req.user.id !== targetId)) {
            return res.status(403).json({ error: "Нет доступа к чужим данным" });
        }

        const user = await userService.findUserById(targetId);
        if (!user) return res.status(404).json({ error: "Пользователь не найден" });
        
        res.json(user);
    } catch (e) {
        res.status(500).json({ error: "Ошибка при получении профиля" });
    }
};

export const getAllUsers = async (req: any, res: Response) => {
    try {
        if (!req.user || req.user.role !== 'ADMIN') {
            return res.status(403).json({ error: "Доступ разрешен только администратору" });
        }
        const users = await userService.findAllUsers();
        res.json(users);
    } catch (e) {
        res.status(500).json({ error: "Ошибка при получении списка пользователей" });
    }
};

export const blockUser = async (req: any, res: Response) => {
    try {
        const targetId = parseInt(req.params.id);

        if (!req.user) return res.status(401).json({ error: "Не авторизован" });

        if (req.user.role === 'ADMIN' || req.user.id === targetId) {
            const user = await userService.updateStatus(targetId, false);
            res.json({ message: "Пользователь успешно заблокирован", id: user.id });
        } else {
            res.status(403).json({ error: "Недостаточно прав для блокировки" });
        }
    } catch (e) {
        res.status(404).json({ error: "Пользователь не найден" });
    }
};