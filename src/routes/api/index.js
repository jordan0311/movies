import { Router } from 'express';
import genreRouter from './genre.routes.js';
import actorsRoutes from './actor.routes.js';
import directorsRouterr from './directors.routes.js';
import moviesRouter from './movies.routes.js';

const apiRouter = Router();

apiRouter.use('/genres', genreRouter);
apiRouter.use('/actors', actorsRoutes);
apiRouter.use('/directors', directorsRouterr);
apiRouter.use('/movies', moviesRouter);

export default apiRouter;
