import { type Response, type NextFunction } from 'express'; 
import jwt from 'jsonwebtoken';

export const SECRET_KEY = "my_super_secret_key";

export const authenticateToken = (req: any, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: "Токен не найден" });

    jwt.verify(token, SECRET_KEY, (err: any, user: any) => {
        if (err) return res.status(403).json({ error: "Неверный или просроченный токен" });
        req.user = user;
        next();
    });
};