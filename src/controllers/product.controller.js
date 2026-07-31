import { Router } from 'express';
import { productService } from '../services';
import { getErrorMessage } from '../utils/error.util.js';

const productController = Router();

productController.get('/', async (req, res) => {
    try {
        const products = await productService.findAll();
        res.render('product', { products });
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(500).json({ message: errorMessage });
    }
});

productController.get('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const product = await productService.findById(id);

        if (!product) {
            return res.status(404).render('404', { message: 'Product not found' });
        }

        res.render('productDetail', { product });
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(500).json({ message: errorMessage });
    }
});



export default productController;