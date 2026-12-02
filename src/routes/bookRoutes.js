import { Router } from 'express';
import { API_ROUTES }  from '../routes.js';

const router = Router();

// Importa os arquivos de MVC
import createBook from '../controllers/create.js';
import deleteBook from '../controllers/delete.js';
import findId from '../controllers/FindById.js';
import listBooks from '../controllers/read.js';
import updateBook from '../controllers/update.js';

router.post(`/${API_ROUTES.create}`, createBook);
router.delete(`/${API_ROUTES.delete}/:id`, deleteBook);
router.get(`/${API_ROUTES.listBook}/:id`, findId);
router.get(`/${API_ROUTES.listBook}`, listBooks);
router.put(`/${API_ROUTES.update}/:id`, updateBook);

export default router;