import { Router } from 'express';
import { 
    getUsers, 
    getUserById, 
    createUser, 
    deleteUser 
} from '../controllers/users.controller.js';

const router = Router();

router.get('/', getUsers);
router.get('/:uid', getUserById);
router.post('/', createUser);
router.delete('/:uid', deleteUser);

export default router;