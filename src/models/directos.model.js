import db from '../db/connect.js';
import { DataTypes } from 'sequelize';
import { Movie } from './movies.model.js';

export const Director = db.define('directors', {
	first_name: { type: DataTypes.STRING, allowNull: false },
	last_name: { type: DataTypes.STRING, allowNull: false },
	nationality: { type: DataTypes.STRING, allowNull: false },
	image: { type: DataTypes.TEXT, allowNull: false },
	birthday: { type: DataTypes.DATEONLY },
});

// Relación N:M con Películas
Director.belongsToMany(Movie, { through: 'movies_directors' });
Movie.belongsToMany(Director, { through: 'movies_directors' });
