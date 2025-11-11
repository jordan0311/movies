import { Router } from 'express';
import {
	create,
	getAll,
	getOne,
	remove,
	update,
	setGenres,
} from '../../controllers/actor.controllers.js';

const actorsRoutes = Router();

// CRUD actores
actorsRoutes.get('/', getAll);
actorsRoutes.get('/:id', getOne);
actorsRoutes.post('/', create);
actorsRoutes.put('/:id', update);
actorsRoutes.delete('/:id', remove);

// Relación N:M
actorsRoutes.post('/:id/genres', setGenres);

export default actorsRoutes;
