
/**
 * Product type definition
 * @property id - Unique product identifier
 * @property name - Product name
 * @property quantity - Product quantity in inventory
 */
interface Product {
  id: string;
  name: string;
  quantity: number;
}


/**
 * Props for ProductList component
 * @property products - Array of products to display
 * @property onQuantityUpdated - Callback to update a product's quantity
 */
interface ProductListProps {
  products: Product[];
  onQuantityUpdated: (productId: string, newQuantity: number) => void;
  onProductDeleted: (productId: string) => void;
}

import React, { useState } from 'react';


/**
 * ProductList component displays a list of products and allows updating their quantities.
 * Each product has its own input and update button, managed independently via state.
 *
 * @param products - Array of products to display
 * @param onQuantityUpdated - Callback to update a product's quantity
 */
const ProductList: React.FC<ProductListProps> = ({ products, onQuantityUpdated, onProductDeleted }) => {
  /**
   * Local state for quantity input fields, keyed by product id.
   * Ensures each product's input is managed independently.
   */
  const [quantityInputs, setQuantityInputs] = useState<{ [id: string]: string }>({});

  /**
   * Handles input change for a specific product's quantity field.
   * @param id - Product id
   * @param value - New input value
   */
  const handleInputChange = (id: string, value: string) => {
    setQuantityInputs((prev) => ({ ...prev, [id]: value }));
  };

  /**
   * Handles update button click for a product.
   * Calls the parent callback if the input is a valid number > 0.
   * Clears the input field after successful update.
   * @param id - Product id
   */
  const handleUpdate = (id: string) => {
    const value = quantityInputs[id];
    const newQuantity = Number(value);
    if (!isNaN(newQuantity) && newQuantity > 0) {
      onQuantityUpdated(id, newQuantity);
      setQuantityInputs((prev) => ({ ...prev, [id]: '' })); // Clear input after update
    }
  };

  console.log('Products in ProductList:', products);
  return (
    <div>
      <h2>Current Inventory</h2>
      {products.length === 0 ? (
        <p>No products in inventory.</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - Quantity: {product.quantity}
              <input
                type="number"
                min="1"
                value={quantityInputs[product.id] ?? ''}
                onChange={(e) => handleInputChange(product.id, e.target.value)}
                placeholder="New quantity"
                style={{ marginLeft: '1em' }}
              />
              <button
                onClick={() => handleUpdate(product.id)}
                style={{ marginLeft: '0.5em' }}
              >
                Update
              </button>
              <button
                onClick={() => onProductDeleted(product.id)}
                style={{ marginLeft: '0.5em', backgroundColor: '#c00', color: '#fff' }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;