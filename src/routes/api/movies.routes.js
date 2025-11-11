import { Router } from 'express';
import {
	create,
	getAll,
	getOne,
	remove,
	update,
	setGenres,
	setActors,
	setDirectors,
} from '../../controllers/movies.controllers.js';

const moviesRouter = Router();

// Rutas CRUD básicas
moviesRouter.get('/', getAll);
moviesRouter.get('/:id', getOne);
moviesRouter.post('/', create);
moviesRouter.put('/:id', update);
moviesRouter.delete('/:id', remove);

// Rutas para asignar relaciones
moviesRouter.post('/:id/genres', setGenres);
moviesRouter.post('/:id/actors', setActors);
moviesRouter.post('/:id/directors', setDirectors);

export default moviesRouter;
