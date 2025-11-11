// movies.model.js
import db from '../db/connect.js';
import { DataTypes } from 'sequelize';
import { Genre } from './genre.model.js';
import { Actor } from './actor.model.js';
import { Director } from './directos.model.js'; // asegúrate de que el export sea exactamente "Director"

export const Movie = db.define('movie', {
	name: { type: DataTypes.STRING, allowNull: false },
	image: { type: DataTypes.TEXT, allowNull: false },
	synopsis: { type: DataTypes.TEXT, allowNull: false },
	release_year: { type: DataTypes.INTEGER, allowNull: false },
});

// Relaciones N:M con Géneros
Movie.belongsToMany(Genre, { through: 'movies_genres' });
Genre.belongsToMany(Movie, { through: 'movies_genres' });

// Relaciones N:M con Actores
Movie.belongsToMany(Actor, { through: 'movies_actors' });
Actor.belongsToMany(Movie, { through: 'movies_actors' });

export const initModels = () => {
	Movie.belongsToMany(Director, { through: 'movies_directors' });
	Director.belongsToMany(Movie, { through: 'movies_directors' });
};
