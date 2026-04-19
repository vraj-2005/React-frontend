import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import menPantsImage from "../assets/IMAGES/Men Pants.png";
import menShirtImage from "../assets/IMAGES/Men Shirt.png";
import menTshirtImage from "../assets/IMAGES/Men Tshirt.png";
import womenKurtiImage from "../assets/IMAGES/Womeen Kurti.png";
import womenSareeImage from "../assets/IMAGES/Women Saree.png";
import womenDressImage from "../assets/IMAGES/Women Dress.png";

export default function CategoryDetail() {
  const navigate = useNavigate();
  const { categoryId } = useParams();

  const categoryData = {
    men: {
      name: "Men's Fashion",
      description: "Discover the latest trends in men's clothing",
      image: "/images/men-category.jpg",
      subCategories: [
        {
          id: "pant",
          name: "Pants",
          image: menPantsImage,
          description: "Comfortable and stylish pants for every occasion",
          count: 15
        },
        {
          id: "shirt",
          name: "Shirts",
          image: menShirtImage,
          description: "Classic and modern shirts for professional and casual wear",
          count: 25
        },
        {
          id: "t-shirt",
          name: "T-Shirts",
          image: menTshirtImage,
          description: "Casual and trendy t-shirts for everyday comfort",
          count: 30
        }
      ]
    },
    women: {
      name: "Women's Fashion",
      description: "Elegant and stylish clothing for modern women",
      image: "/images/women-category.jpg",
      subCategories: [
        {
          id: "kurtis",
          name: "Kurtis",
          image: womenKurtiImage,
          description: "Traditional and contemporary kurtis with beautiful designs",
          count: 20
        },
        {
          id: "sarees",
          name: "Sarees",
          image: womenSareeImage,
          description: "Elegant sarees for festivals and special occasions",
          count: 18
        },
        {
          id: "western-dress",
          name: "Western Dresses",
          image: womenDressImage,
          description: "Modern western dresses for casual and formal wear",
          count: 22
        }
      ]
    }
  };

  const category = categoryData[categoryId];

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <button
            onClick={() => navigate('/categories')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Categories
          </button>
        </div>
      </div>
    );
  }

  const handleSubCategoryClick = (subCategoryId) => {
    navigate(`/products?category=${subCategoryId}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
          <p className="text-lg text-gray-600">{category.description}</p>
        </div>

        {/* Sub-Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {category.subCategories.map((subCat) => (
            <div
              key={subCat.id}
              onClick={() => handleSubCategoryClick(subCat.id)}
              className="group cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={subCat.image}
                  alt={subCat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{subCat.name}</h3>
                  <p className="text-sm opacity-90 mb-2">{subCat.description}</p>
                  <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    {subCat.count} items
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-12 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate('/categories')}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              ← Back to Categories
            </button>
            <button
              onClick={() => navigate('/products')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View All Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}