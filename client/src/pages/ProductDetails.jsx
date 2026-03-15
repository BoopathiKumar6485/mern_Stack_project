import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import { getProductById } from '../services/api';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    addToCart(product);
    alert('Product added to cart!');
  };

  if (loading) return <Loader />;
  if (!product) return null;

  return (
    <div className="product-details">
      <div className="container">
        <div className="product-details-grid">
          <div className="product-image-section">
            <img src={product.image} alt={product.name} className="detail-image" />
          </div>
          
          <div className="product-info-section">
            <h1 className="detail-name">{product.name}</h1>
            <p className="detail-category">{product.category}</p>
            <p className="detail-price">${product.price.toLocaleString()}</p>
            
            <div className="detail-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <button onClick={handleAddToCart} className="add-to-cart-btn">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;