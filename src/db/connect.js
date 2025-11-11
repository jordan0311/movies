import { Sequelize } from 'sequelize';
import { env } from '../env/index.js';

const sequelize = new Sequelize(env.DATABASE_URL, {
	dialect: 'postgres',
	logging: false,
});

export const connectDB = async () => {
	console.log('Conectando con la base de datos...');
	await sequelize.authenticate();
	console.log('Base de datos conectada');
	console.log('Sincronizando nuestros modelos...');
	await sequelize.sync({ alter: false });
	console.log('Modelos sincronizados');
};

export default sequelize;
