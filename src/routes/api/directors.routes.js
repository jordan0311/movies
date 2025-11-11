import { Router } from 'express';
import {
	create,
	getAll,
	getOne,
	update,
	remove,
	setMovies,
} from '../../controllers/directors.controllers.js';

const directorsRouter = Router();

// Endpoints CRUD
directorsRouter.get('/', getAll);
directorsRouter.get('/:id', getOne);
directorsRouter.post('/', create);
directorsRouter.put('/:id', update);
directorsRouter.delete('/:id', remove);

// Endpoint para asignar películas a un director
directorsRouter.post('/:id/movies', setMovies);

export default directorsRouter;
