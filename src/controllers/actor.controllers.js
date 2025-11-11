import { catchError } from '../middlewares/catchError.js';
import { Actor } from '../models/actor.model.js';
import { Genre } from '../models/genre.model.js';

export const getAll = catchError(async (req, res) => {
	const actors = await Actor.findAll({ include: [Genre] });
	res.json(actors);
});

export const getOne = catchError(async (req, res) => {
	const { id } = req.params;
	const actor = await Actor.findByPk(id, { include: Genre });
	if (!actor) return res.status(404).json({ message: 'Actor not found' });
	res.json(actor);
});

export const create = catchError(async (req, res) => {
	const actor = await Actor.create(req.body);
	res.status(201).json(actor);
});

export const update = catchError(async (req, res) => {
	const { id } = req.params;
	const [rowsUpdated] = await Actor.update(req.body, { where: { id } });
	if (!rowsUpdated) return res.status(404).json({ message: 'Actor not found' });
	res.json({ message: 'Actor updated successfully' });
});

export const remove = catchError(async (req, res) => {
	const { id } = req.params;
	await Actor.destroy({ where: { id } });
	res.status(204).end();
});

export const setGenres = catchError(async (req, res) => {
	const { id } = req.params;
	const actor = await Actor.findByPk(id);
	if (!actor) return res.status(404).json({ message: 'Actor not found' });

	if (!Array.isArray(req.body) || req.body.length === 0)
		return res
			.status(400)
			.json({ message: 'Body must be a non-empty array of genre IDs' });

	const validGenres = await Genre.findAll({ where: { id: req.body } });
	if (validGenres.length !== req.body.length)
		return res.status(400).json({ message: 'Some genre IDs do not exist' });

	await actor.setGenres(req.body);
	const genres = await actor.getGenres();
	res.json(genres);
});
