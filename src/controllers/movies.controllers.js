import { catchError } from '../middlewares/catchError.js';
import { Movie } from '../models/movies.model.js';
import { Genre } from '../models/genre.model.js';
import { Actor } from '../models/actor.model.js';
import { Director } from '../models/directos.model.js';

// Obtener todas las películas con sus relaciones
export const getAll = catchError(async (req, res) => {
	const movies = await Movie.findAll({
		include: [Genre, Actor, Director],
	});
	res.json(movies);
});

// Obtener una película por id con sus relaciones
export const getOne = catchError(async (req, res) => {
	const { id } = req.params;
	const movie = await Movie.findByPk(id, {
		include: [Genre, Actor, Director],
	});
	if (!movie) return res.status(404).json({ message: 'Movie not found' });
	res.json(movie);
});

// Crear película
export const create = catchError(async (req, res) => {
	const movie = await Movie.create(req.body);
	res.status(201).json(movie);
});

// Actualizar película
export const update = catchError(async (req, res) => {
	const { id } = req.params;
	const [updated] = await Movie.update(req.body, { where: { id } });
	if (!updated) return res.status(404).json({ message: 'Movie not found' });
	const movie = await Movie.findByPk(id);
	res.json(movie);
});

// Eliminar película
export const remove = catchError(async (req, res) => {
	const { id } = req.params;
	await Movie.destroy({ where: { id } });
	res.status(204).end();
});

// Asignar géneros a la película
export const setGenres = catchError(async (req, res) => {
	const { id } = req.params;
	const movie = await Movie.findByPk(id);
	if (!movie) return res.status(404).json({ message: 'Movie not found' });

	if (!Array.isArray(req.body) || req.body.length === 0)
		return res
			.status(400)
			.json({ message: 'Body must be a non-empty array of genre IDs' });

	const validGenres = await Genre.findAll({ where: { id: req.body } });
	if (validGenres.length !== req.body.length)
		return res.status(400).json({ message: 'Some genre IDs do not exist' });

	await movie.setGenres(req.body);
	const genres = await movie.getGenres();
	res.json(genres);
});

// Asignar actores a la película
export const setActors = catchError(async (req, res) => {
	const { id } = req.params;
	const movie = await Movie.findByPk(id);
	if (!movie) return res.status(404).json({ message: 'Movie not found' });

	if (!Array.isArray(req.body) || req.body.length === 0)
		return res
			.status(400)
			.json({ message: 'Body must be a non-empty array of actor IDs' });

	const validActors = await Actor.findAll({ where: { id: req.body } });
	if (validActors.length !== req.body.length)
		return res.status(400).json({ message: 'Some actor IDs do not exist' });

	await movie.setActors(req.body);
	const actors = await movie.getActors();
	res.json(actors);
});

// Asignar directores a la película
export const setDirectors = catchError(async (req, res) => {
	const { id } = req.params;
	const movie = await Movie.findByPk(id);
	if (!movie) return res.status(404).json({ message: 'Movie not found' });

	if (!Array.isArray(req.body) || req.body.length === 0)
		return res
			.status(400)
			.json({ message: 'Body must be a non-empty array of director IDs' });

	const validDirectors = await Director.findAll({ where: { id: req.body } });
	if (validDirectors.length !== req.body.length)
		return res.status(400).json({ message: 'Some director IDs do not exist' });

	await movie.setDirectors(req.body);
	const directors = await movie.getDirectors();
	res.json(directors);
});
