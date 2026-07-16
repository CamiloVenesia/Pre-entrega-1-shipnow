import { productService } from '../services/products.service.js';

export const getProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error del servidor' });
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await productService.getProductById(req.params.pid);
        res.json(product);
    } catch (error) {
        if (error.message === 'NOT_FOUND') return res.status(404).json({ error: 'Producto no encontrado' });
        res.status(500).json({ error: 'Error del servidor' });
    }
};

export const createProduct = async (req, res) => {
    try {
        const newProduct = await productService.createProduct(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        if (error.message === 'MISSING_DATA') return res.status(400).json({ error: 'Faltan datos obligatorios (name, price, stock)' });
        if (error.message === 'INVALID_PRICE') return res.status(400).json({ error: 'El precio no puede ser negativo' });
        if (error.message === 'INVALID_STOCK') return res.status(400).json({ error: 'El stock no puede ser negativo' });
        res.status(500).json({ error: 'Error del servidor' });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await productService.updateProduct(req.params.pid, req.body);
        res.json(updatedProduct);
    } catch (error) {
        if (error.message === 'NOT_FOUND') return res.status(404).json({ error: 'Producto no encontrado' });
        if (error.message === 'INVALID_PRICE') return res.status(400).json({ error: 'El precio no puede ser negativo' });
        if (error.message === 'INVALID_STOCK') return res.status(400).json({ error: 'El stock no puede ser negativo' });
        res.status(500).json({ error: 'Error del servidor' });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        await productService.deleteProduct(req.params.pid);
        res.json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
        if (error.message === 'NOT_FOUND') return res.status(404).json({ error: 'Producto no encontrado' });
        res.status(500).json({ error: 'Error del servidor' });
    }
};