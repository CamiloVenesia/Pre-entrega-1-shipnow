import { userService } from '../services/users.service.js';

export const getUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).send('Error del servidor');
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await userService.getUserById(req.params.uid);
        res.json(user);
    } catch (error) {
        if (error.message === 'NOT_FOUND') return res.status(404).json({ error: 'Usuario no encontrado' });
        res.status(500).send('Error del servidor');
    }
};

export const createUser = async (req, res) => {
    try {
        const newUser = await userService.createUser(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        if (error.message === 'MISSING_DATA') return res.status(400).send('Faltan datos obligatorios');
        if (error.message === 'CANNOT_CREATE_ADMIN') return res.status(403).send('No puedes crear admin');
        if (error.message === 'EMAIL_EXISTS') return res.status(409).json({ error: 'El email ya esta registrado' });
        
        res.status(500).send('Error del servidor');
    }
};

export const deleteUser = async (req, res) => {
    try {
        await userService.deleteUser(req.params.uid);
        res.json({ message: 'Usuario eliminado' });
    } catch (error) {
        if (error.message === 'NOT_FOUND') return res.status(404).json({ error: 'Usuario no encontrado' });
        res.status(500).send('Error del servidor');
    }
};