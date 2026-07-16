import { productRepository } from '../repositories/products.repository.js';
import { PRODUCT_STATUS } from '../constants/index.js';

class ProductService {
    async getAllProducts() {
        return await productRepository.getAll();
    }

    async getProductById(id) {
        const product = await productRepository.getById(id);
        if (!product) throw new Error('NOT_FOUND');
        return product;
    }

    async createProduct(data) {
        if (!data.name || data.price === undefined || data.stock === undefined) {
            throw new Error('MISSING_DATA');
        }
        if (data.price < 0) throw new Error('INVALID_PRICE');
        if (data.stock < 0) throw new Error('INVALID_STOCK');

        // Lógica de negocio: El status depende del stock
        const status = data.stock > 0 ? (data.status || PRODUCT_STATUS.AVAILABLE) : PRODUCT_STATUS.OUT_OF_STOCK;
        
        const newProduct = { ...data, status };
        return await productRepository.create(newProduct);
    }

    async updateProduct(id, data) {
        const product = await productRepository.getById(id);
        if (!product) throw new Error('NOT_FOUND');

        if (data.price !== undefined && data.price < 0) throw new Error('INVALID_PRICE');
        if (data.stock !== undefined && data.stock < 0) throw new Error('INVALID_STOCK');

        // Lógica de actualización de status si cambia el stock
        let status = data.status || product.status;
        if (data.stock !== undefined) {
            status = data.stock > 0 ? (data.status || PRODUCT_STATUS.AVAILABLE) : PRODUCT_STATUS.OUT_OF_STOCK;
        }

        const updateData = { ...data, status };
        return await productRepository.update(id, updateData);
    }

    async deleteProduct(id) {
        const product = await productRepository.delete(id);
        if (!product) throw new Error('NOT_FOUND');
        return product;
    }
}

export const productService = new ProductService();