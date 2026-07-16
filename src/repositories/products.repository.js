import Product from '../models/product.model.js';

class ProductRepository {
    async getAll() {
        // Acá podríamos agregar filtros por defecto en el futuro (ej: traer solo los disponibles)
        return await Product.find();
    }

    async getById(id) {
        return await Product.findById(id);
    }

    async create(productData) {
        return await Product.create(productData);
    }

    async update(id, updateData) {
        // El { new: true } es para que Mongoose nos devuelva el documento ya actualizado
        return await Product.findByIdAndUpdate(id, updateData, { new: true });
    }

    async delete(id) {
        return await Product.findByIdAndDelete(id);
    }
}

export const productRepository = new ProductRepository();