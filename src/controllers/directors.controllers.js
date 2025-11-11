import { catchError } from '../middlewares/catchError.js';
import { Director } from '../models/directos.model.js';
import { Movie } from '../models/movies.model.js';

// Obtener todos los directores con sus películas
export const getAll = catchError(async (req, res) => {
	const directors = await Director.findAll({ include: Movie });
	res.json(directors);
});

// Obtener un director por id
export const getOne = catchError(async (req, res) => {
	const { id } = req.params;
	const director = await Directors.findByPk(id, { include: Movies });
	if (!director) return res.status(404).json({ message: 'Director not found' });
	res.json(director);
});

// Crear un director
export const create = catchError(async (req, res) => {
	const director = await Director.create(req.body);
	res.status(201).json(director);
});

// Actualizar un director
export const update = catchError(async (req, res) => {
	const { id } = req.params;
	const [updated] = await Director.update(req.body, { where: { id } });
	if (!updated) return res.status(404).json({ message: 'Director not found' });
	const director = await Director.findByPk(id);
	res.json(director);
});

// Eliminar un director
export const remove = catchError(async (req, res) => {
	const { id } = req.params;
	await Directors.destroy({ where: { id } });
	res.status(204).end();
});

// Asignar películas a un director
export const setMovies = catchError(async (req, res) => {
	const { id } = req.params;
	const director = await Director.findByPk(id);
	if (!director) return res.status(404).json({ message: 'Director not found' });

	if (!Array.isArray(req.body) || req.body.length === 0) {
		return res
			.status(400)
			.json({ message: 'Body must be a non-empty array of movie IDs' });
	}

	const movies = await Movie.findAll({ where: { id: req.body } });
	if (movies.length !== req.body.length) {
		return res.status(400).json({ message: 'Some movie IDs do not exist' });
	}

	await director.setMovies(req.body);
	const assignedMovies = await director.getMovies();
	res.json(assignedMovies);
});
