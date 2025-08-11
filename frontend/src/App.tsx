import { useState, useEffect } from 'react';
import ProductList from '../../frontend/src/components/ProductList';
import AddProductForm from '../../frontend/src/components/AddProductForm';
import UpdateQuantityForm from './components/UpdateQuantityForm';
import './App.css';
import { fetchProducts, addProduct, updateProductQuantity, deleteProduct } from '../../frontend/src/api';


function App() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  /**
   * Adds a new product to the products state.
   * @param newProduct - The product object to add
   */
  /**
   * Adds a new product to the backend and updates local state with the returned product (with valid id).
   * @param productData - The product object to add (name, quantity)
   */
  const handleProductAdded = async (productData: { name: string; quantity: number }) => {
    try {
      const newProduct = await addProduct(productData);
      setProducts((prevProducts) => [...prevProducts, newProduct]);
    } catch (err: any) {
      setError(err.message);
    }
  };

  /**
   * Updates the quantity of a product in the products state.
   * @param productId - The id of the product to update
   * @param newQuantity - The new quantity value
   */
  /**
   * Updates the quantity of a product in the backend and local state.
   * @param productId - The id of the product to update
   * @param newQuantity - The new quantity value
   */
  const handleQuantityUpdated = async (productId: string, newQuantity: number) => {
    try {
      console.log('Updating product:', productId, 'to quantity:', newQuantity);
      const updatedProduct = await updateProductQuantity(productId, newQuantity);
      console.log('Backend returned updated product:', updatedProduct);
      setProducts((prevProducts) => {
        console.log('Previous products:', prevProducts);
        const newProducts = prevProducts.map((product) =>
          product.id === productId ? updatedProduct : product
        );
        console.log('New products after update:', newProducts);
        return newProducts;
      });
    } catch (err: any) {
      setError(err.message);
    }
  };

  /**
   * Deletes a product from the backend and updates local state.
   * @param productId - The id of the product to delete
   */
  const handleProductDeleted = async (productId: string) => {
    setDeletingId(productId);
    try {
      await deleteProduct(productId);
      setProducts((prevProducts) => prevProducts.filter((product) => product.id !== productId));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <div>Loading products...</div>;
  }

  if (error) {
    return <div>Error loading products: {error}</div>;
  }

  return (
    <div className="App">
      <h1>Simple Inventory</h1>
      <AddProductForm onProductAdded={handleProductAdded} />
      <ProductList
        products={products}
        onQuantityUpdated={handleQuantityUpdated}
        onProductDeleted={handleProductDeleted}
        deletingId={deletingId}
      />
      <UpdateQuantityForm products={products} />
    </div>
  );
}

export default App;