"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Product API Backend
 *
 * Endpoints:
 *   GET    /api/products         - List all products
 *   POST   /api/products         - Add a new product (requires name and quantity)
 *   PUT    /api/products/:id     - Update product quantity by ID
 *   DELETE /api/products/:id     - Delete a product by ID
 *
 * Data is stored in-memory and resets on server restart.
 */
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors")); // Import the cors package
const app = (0, express_1.default)();
// Create Express app instance
const port = 3001;
// Port for backend server
// Enable CORS for all origins
app.use((0, cors_1.default)());
// Enable CORS for all origins
app.use(express_1.default.json());
// Parse JSON request bodies
// In-memory data store (will be implemented by the candidate)
const products = {};
/**
 * In-memory product store
 * Format: { [id]: { id, name, quantity } }
 */
let nextId = 1;
// Next product ID (auto-increment)
// GET /api/products (will be implemented by the candidate)
app.get('/api/products', (req, res) => {
    /**
     * GET /api/products
     * Returns all products as an array
     */
    res.json(Object.values(products));
});
// POST /api/products (will be implemented by the candidate)
app.post('/api/products', (req, res) => {
    /**
     * POST /api/products
     * Adds a new product
     * Request body: { name: string, quantity: number }
     * Validation: name must be non-empty string, quantity must be non-negative number
     * Returns: created product object
     */
    const { name, quantity } = req.body;
    // Validate name: must be a non-empty string
    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'Invalid product data' });
    }
    // Validate quantity: must be a non-negative number
    if (typeof quantity !== 'number' || quantity <= 0) {
        return res.status(400).json({ error: 'Invalid product data' });
    }
    const id = String(nextId);
    nextId++;
    const product = {
        id: id.toString(),
        name: name.trim(),
        quantity
    };
    products[id] = product;
    return res.status(201).json(product);
});
// PUT /api/products/:id (will be implemented by the candidate)
app.put('/api/products/:id', (req, res) => {
    /**
     * PUT /api/products/:id
     * Updates the quantity of an existing product
     * Request body: { quantity: number }
     * Validation: quantity must be non-negative number
     * Returns: updated product object
     */
    const { quantity } = req.body;
    const { id } = req.params;
    // Validate quantity: must be a non-negative number
    if (typeof quantity !== 'number' || quantity <= 0) {
        return res.status(400).json({ error: 'Invalid product data' });
    }
    const product = products[id];
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    product.quantity = quantity;
    return res.status(200).json(product);
});
// DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
    /**
     * DELETE /api/products/:id
     * Deletes a product by ID
     * Returns: { message: 'Product deleted' } on success
     */
    const { id } = req.params;
    const product = products[id];
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    delete products[id];
    return res.status(200).json({ message: 'Product deleted' });
});
app.listen(port, () => {
    // Start backend server
    console.log(`Backend server running on http://localhost:${port}`);
});
// Export the app for testing
exports.default = app;
// Export app for testing
