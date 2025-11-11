import db from '../db/connect.js';
import { DataTypes } from 'sequelize';
import { Genre } from './genre.model.js';

export const Actor = db.define('actor', {
	first_name: { type: DataTypes.STRING, allowNull: false },
	last_name: { type: DataTypes.STRING, allowNull: false },
	nationality: { type: DataTypes.STRING, allowNull: false },
	image: { type: DataTypes.TEXT, allowNull: false },
	birthday: { type: DataTypes.DATEONLY },
});
// Relación N:M con Genre
// Relación N:M
Actor.belongsToMany(Genre, { through: 'actors_genres' });
Genre.belongsToMany(Actor, { through: 'actors_genres' });
