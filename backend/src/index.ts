
/**
 * Backend API for managing products.
 *
 * Endpoints:
 *   GET    /api/products         - List all products
 *   POST   /api/products         - Add a new product (requires name and quantity)
 *   PUT    /api/products/:id     - Update product quantity by id
 *   DELETE /api/products/:id     - Delete a product by id
 *
 * All data is stored in-memory and will reset on server restart.
 */
import express, { Request, Response } from 'express';
import cors from 'cors';

/** Express app instance */
const app = express();

/** Server port */
const port = 3001;

// Enable CORS for all origins
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

/**
 * In-memory data store for products.
 * Keyed by product id.
 * Example product: { id: '1', name: 'Apple', quantity: 10 }
 */
const products: { [key: string]: { id: string; name: string; quantity: number } } = {};
let nextId = 1;

/**
 * GET /api/products
 * Returns an array of all products.
 */
app.get('/api/products', (req: Request, res: Response) => {
  res.json(Object.values(products));
});

/**
 * POST /api/products
 * Adds a new product. Requires 'name' (string, non-empty) and 'quantity' (number > 0).
 * Returns the created product object.
 */
app.post('/api/products', (req: Request, res: Response) => {
  const { name, quantity } = req.body;

  // Validate name
  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  // Validate quantity
  if (typeof quantity !== 'number' || !Number.isFinite(quantity) || quantity <= 0) {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  // Create new product
  const id = String(nextId);
  nextId++;
  const product = { 
    id: id.toString(), 
    name: name.trim(), 
    quantity 
  };

  products[id] = product;
  res.status(201).json(product);
});

/**
 * PUT /api/products/:id
 * Updates the quantity of an existing product by id. Requires 'quantity' (number > 0).
 * Returns the updated product object.
 */
app.put('/api/products/:id', (req: Request, res: Response) => {
  const { quantity } = req.body;
  const { id } = req.params;

  // Validate quantity
  if (typeof quantity !== 'number' || !Number.isFinite(quantity) || quantity <= 0) {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  const product = products[id];
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  product.quantity = quantity;
  products[id] = product;
  res.status(200).json(product);
});

/**
 * DELETE /api/products/:id
 * Deletes a product by id. Returns a success message or 404 if not found.
 */
app.delete('/api/products/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const product = products[id];
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  delete products[id];
  res.status(200).json({ message: 'Product deleted' });
});

// Start the server
app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});


/** Export the app for testing */
export default app;