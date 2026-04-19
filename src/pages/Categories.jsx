import React from "react";
import { useNavigate } from "react-router-dom";
import menImage from "../assets/IMAGES/Men.png";
import womenImage from "../assets/IMAGES/Women.png";

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    {
      id: "men",
      name: "Men",
      image: menImage,
      description: "Discover our collection of men's fashion",
      subCategories: ["pant", "shirt", "t-shirt"]
    },
    {
      id: "women",
      name: "Women",
      image: womenImage,
      description: "Explore elegant women's clothing",
      subCategories: ["kurtis", "sarees", "western-dress"]
    }
  ];

  const handleCategoryClick = (categoryId) => {
    navigate(`/categories/${categoryId}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
          <p className="text-lg text-gray-600">Choose your style and explore our collections</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="group cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-fit group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h2 className="text-3xl font-bold mb-2">{category.name}</h2>
                  <p className="text-lg opacity-90">{category.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.subCategories.map((subCat) => (
                      <span
                        key={subCat}
                        className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm capitalize"
                      >
                        {subCat.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Or browse all products</h3>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            View All Products
          </button>
        </div>
      </div>
    </div>
  );
}