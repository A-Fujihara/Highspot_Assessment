
import React from 'react';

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
 * Props for displaying a list of products (inventory only)
 * @property products - Array of products to display
 */
interface ProductListProps {
  products: Product[];
}

/**
 * UpdateQuantityForm (now just displays inventory)
 * @param products - Array of products to display
 */
const UpdateQuantityForm: React.FC<ProductListProps> = ({ products }) => {
  return (
    <div style={{ marginBottom: '1em' }}>
      <h3>Current Inventory</h3>
      {products.length === 0 ? (
        <p>No products in inventory.</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - Quantity: {product.quantity}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UpdateQuantityForm;
