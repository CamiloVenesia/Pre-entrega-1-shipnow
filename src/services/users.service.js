import { userRepository } from '../repositories/users.repository.js';
import { USER_ROLES } from '../constants/index.js';

class UserService {
    async getAllUsers() {
        return await userRepository.getAll();
    }

    async getUserById(id) {
        const user = await userRepository.getById(id);
        if (!user) throw new Error('NOT_FOUND');
        return user;
    }

    async createUser(data) {
        const { firstName, lastName, email, password, role } = data;

        if (!firstName || !lastName || !email || !password) {
            throw new Error('MISSING_DATA');
        }

        // Regla de Negocio: No se pueden crear administradores por este medio
        if (role === USER_ROLES.ADMIN) {
            throw new Error('CANNOT_CREATE_ADMIN');
        }

        // Regla de Negocio: El email debe ser único
        const existingUser = await userRepository.getByEmail(email);
        if (existingUser) {
            throw new Error('EMAIL_EXISTS');
        }

        const newUser = {
            firstName,
            lastName,
            email,
            password,
            role: role || USER_ROLES.CUSTOMER
        };

        return await userRepository.create(newUser);
    }

    async deleteUser(id) {
        const user = await userRepository.delete(id);
        if (!user) throw new Error('NOT_FOUND');
        return user;
    }
}

export const userService = new UserService();