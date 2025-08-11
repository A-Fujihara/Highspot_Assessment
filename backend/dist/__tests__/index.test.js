"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const supertest_1 = __importDefault(require("supertest"));
const index_1 = __importDefault(require("../index")); // Adjust the path to your app file
(0, vitest_1.describe)('Product API Endpoints', () => {
    (0, vitest_1.beforeEach)(() => {
        // Reset any in-memory data before each test to ensure isolation
        // You might need to access and reset your data store here depending on your implementation
        // Example (if using a simple object):
        // import { resetProducts } from '../dataStore'; // Assuming you have a way to reset
        // resetProducts();
    });
    (0, vitest_1.it)('should return an empty array for GET /api/products initially', async () => {
        const response = await (0, supertest_1.default)(index_1.default).get('/api/products');
        (0, vitest_1.expect)(response.status).toBe(200);
        (0, vitest_1.expect)(response.body).toEqual([]);
    });
    (0, vitest_1.it)('should add a product via POST /api/products and return it with an ID', async () => {
        const newProduct = { name: 'Apple', quantity: 10 };
        const response = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send(newProduct)
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(response.status).toBe(201);
        (0, vitest_1.expect)(response.body).toMatchObject({ id: vitest_1.expect.any(String), name: 'Apple', quantity: 10 });
    });
    (0, vitest_1.it)('should retrieve the added product via GET /api/products', async () => {
        const newProduct = { name: 'Banana', quantity: 5 };
        await (0, supertest_1.default)(index_1.default).post('/api/products').send(newProduct).set('Content-Type', 'application/json');
        const response = await (0, supertest_1.default)(index_1.default).get('/api/products');
        (0, vitest_1.expect)(response.status).toBe(200);
        (0, vitest_1.expect)(response.body).toEqual(vitest_1.expect.arrayContaining([
            vitest_1.expect.objectContaining({ name: 'Banana', quantity: 5 }),
        ]));
    });
    (0, vitest_1.it)('should update a product quantity via PUT /api/products/:id', async () => {
        const newProduct = { name: 'Orange', quantity: 8 };
        const postResponse = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send(newProduct)
            .set('Content-Type', 'application/json');
        const productId = postResponse.body.id;
        const updatedProduct = { quantity: 15 };
        const putResponse = await (0, supertest_1.default)(index_1.default)
            .put(`/api/products/${productId}`)
            .send(updatedProduct)
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(putResponse.status).toBe(200);
        (0, vitest_1.expect)(putResponse.body).toMatchObject({ id: productId, name: 'Orange', quantity: 15 });
    });
    (0, vitest_1.it)('should return 404 for updating a non-existent product', async () => {
        const response = await (0, supertest_1.default)(index_1.default)
            .put('/api/products/nonexistent-id')
            .send({ quantity: 10 })
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(response.status).toBe(404);
        (0, vitest_1.expect)(response.body).toEqual({ error: 'Product not found' });
    });
    (0, vitest_1.it)('should return 400 for invalid POST data (missing name)', async () => {
        const response = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send({ quantity: 5 })
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(response.status).toBe(400);
        (0, vitest_1.expect)(response.body).toEqual({ error: 'Invalid product data' });
    });
    (0, vitest_1.it)('should return 400 for invalid POST data (invalid quantity)', async () => {
        const response = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send({ name: 'Mango', quantity: 'invalid' })
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(response.status).toBe(400);
        (0, vitest_1.expect)(response.body).toEqual({ error: 'Invalid product data' });
    });
    (0, vitest_1.it)('should return 400 for invalid PUT data (invalid quantity)', async () => {
        const newProduct = { name: 'Grape', quantity: 12 };
        const postResponse = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send(newProduct)
            .set('Content-Type', 'application/json');
        const productId = postResponse.body.id;
        const response = await (0, supertest_1.default)(index_1.default)
            .put(`/api/products/${productId}`)
            .send({ quantity: 'invalid' })
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(response.status).toBe(400);
        (0, vitest_1.expect)(response.body).toEqual({ error: 'Invalid product data' });
    });
    // TODO: Add a test case to check the behavior when trying to update a product with a negative quantity.
    (0, vitest_1.it)('should handle PUT request with negative quantity', async () => {
        // Add a product first
        const newProduct = { name: 'Peach', quantity: 5 };
        const postResponse = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send(newProduct)
            .set('Content-Type', 'application/json');
        const productId = postResponse.body.id;
        // Try to update with a negative quantity
        const response = await (0, supertest_1.default)(index_1.default)
            .put(`/api/products/${productId}`)
            .send({ quantity: -10 })
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(response.status).toBe(400);
        (0, vitest_1.expect)(response.body).toEqual({ error: 'Invalid product data' });
    });
    // TODO: Add a test case to ensure the backend returns the correct product structure in all successful responses.
    (0, vitest_1.it)('should ensure all successful responses have the correct product structure', async () => {
        // Add a product
        const newProduct = { name: 'Kiwi', quantity: 7 };
        const postResponse = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send(newProduct)
            .set('Content-Type', 'application/json');
        // Check POST response structure
        (0, vitest_1.expect)(postResponse.status).toBe(201);
        (0, vitest_1.expect)(postResponse.body).toEqual({
            id: vitest_1.expect.any(String),
            name: 'Kiwi',
            quantity: 7
        });
        const productId = postResponse.body.id;
        // Check GET response structure
        const getResponse = await (0, supertest_1.default)(index_1.default).get('/api/products');
        (0, vitest_1.expect)(getResponse.status).toBe(200);
        (0, vitest_1.expect)(getResponse.body).toEqual(vitest_1.expect.arrayContaining([
            {
                id: productId,
                name: 'Kiwi',
                quantity: 7
            }
        ]));
        // Check PUT response structure
        const putResponse = await (0, supertest_1.default)(index_1.default)
            .put(`/api/products/${productId}`)
            .send({ quantity: 12 })
            .set('Content-Type', 'application/json');
        (0, vitest_1.expect)(putResponse.status).toBe(200);
        (0, vitest_1.expect)(putResponse.body).toEqual({
            id: productId,
            name: 'Kiwi',
            quantity: 12
        });
        // Add another product and check DELETE response
        const delProduct = { name: 'Plum', quantity: 3 };
        const delPostResponse = await (0, supertest_1.default)(index_1.default)
            .post('/api/products')
            .send(delProduct)
            .set('Content-Type', 'application/json');
        const delProductId = delPostResponse.body.id;
        const delResponse = await (0, supertest_1.default)(index_1.default)
            .delete(`/api/products/${delProductId}`);
        (0, vitest_1.expect)(delResponse.status).toBe(200);
        (0, vitest_1.expect)(delResponse.body).toEqual({ message: 'Product deleted' });
    });
    // TODO: If you implement deletion, add tests for the DELETE /api/products/:id endpoint.
    (0, vitest_1.describe)('DELETE /api/products/:id', () => {
        (0, vitest_1.it)('should delete an existing product', async () => {
            // Add a product
            const newProduct = { name: 'Pear', quantity: 4 };
            const postResponse = await (0, supertest_1.default)(index_1.default)
                .post('/api/products')
                .send(newProduct)
                .set('Content-Type', 'application/json');
            const productId = postResponse.body.id;
            // Delete the product
            const delResponse = await (0, supertest_1.default)(index_1.default)
                .delete(`/api/products/${productId}`);
            (0, vitest_1.expect)(delResponse.status).toBe(200);
            (0, vitest_1.expect)(delResponse.body).toEqual({ message: 'Product deleted' });
            // Ensure product is gone
            const getResponse = await (0, supertest_1.default)(index_1.default).get('/api/products');
            (0, vitest_1.expect)(getResponse.body).not.toEqual(vitest_1.expect.arrayContaining([
                vitest_1.expect.objectContaining({ id: productId })
            ]));
        });
        (0, vitest_1.it)('should return 404 for deleting a non-existent product', async () => {
            const delResponse = await (0, supertest_1.default)(index_1.default)
                .delete('/api/products/nonexistent-id');
            (0, vitest_1.expect)(delResponse.status).toBe(404);
            (0, vitest_1.expect)(delResponse.body).toEqual({ error: 'Product not found' });
        });
    });
});
