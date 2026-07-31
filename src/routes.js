import { Router } from 'express';
import homeController from './controllers/home.controller.js';
import userController from './controllers/user.controller.js';
// import productController from './controllers/product.controller.js';

const router = Router();

router.use('/', homeController);
router.use('/user', userController);
// router.use('/product', productController);

router.use('*name', (req, res) => {
    res.status(404).render('404');
});

export default router;