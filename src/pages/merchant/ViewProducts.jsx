import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant/delete-product/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Product deleted successfully!");
        fetchProducts();
      } else {
        alert("Failed to delete product");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Network error. Please try again.");
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/merchant/update-product/${editingProduct._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: editingProduct.name,
          price: editingProduct.price,
          size: editingProduct.size,
          color: editingProduct.color,
        }),
      });

      if (response.ok) {
        alert("Product updated successfully!");
        setEditingProduct(null);
        fetchProducts();
      } else {
        alert("Failed to update product");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Network error. Please try again.");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading products...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Products</h2>
          <button
            onClick={() => navigate("/merchant/add-product")}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Add New Product
          </button>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">No products found. Add your first product!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-white shadow-md rounded p-4">
                <img
                  src={`${import.meta.env.VITE_API_URL}${product.image}`}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded mb-4"
                />

                {editingProduct && editingProduct._id === product._id ? (
                  <form onSubmit={handleUpdate}>
                    <input
                      type="text"
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                      className="w-full border p-2 rounded mb-2"
                      required
                    />
                    <input
                      type="number"
                      value={editingProduct.price}
                      onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                      className="w-full border p-2 rounded mb-2"
                      required
                    />
                    <select
                      value={editingProduct.size}
                      onChange={(e) => setEditingProduct({...editingProduct, size: e.target.value})}
                      className="w-full border p-2 rounded mb-2"
                      required
                    >
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="XXL">XXL</option>
                    </select>
                    <input
                      type="text"
                      value={editingProduct.color}
                      onChange={(e) => setEditingProduct({...editingProduct, color: e.target.value})}
                      className="w-full border p-2 rounded mb-2"
                      required
                    />
                    <div className="flex gap-2">
                      <button type="submit" className="flex-1 bg-green-500 text-white py-1 rounded text-sm">
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingProduct(null)}
                        className="flex-1 bg-gray-500 text-white py-1 rounded text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                    <p className="text-blue-600 font-bold mb-1">₹{product.price}</p>
                    <p className="text-sm text-gray-600 mb-1">Size: {product.size}</p>
                    <p className="text-sm text-gray-600 mb-4">Color: {product.color}</p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1 bg-yellow-500 text-white py-1 rounded text-sm hover:bg-yellow-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="flex-1 bg-red-500 text-white py-1 rounded text-sm hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/merchant/dashboard")}
            className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}