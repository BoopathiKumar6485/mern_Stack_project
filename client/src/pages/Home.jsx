import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { getProducts } from '../services/api';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const { data } = await getProducts();
        setFeaturedProducts(data.slice(0, 4)); // Get first 4 products as featured
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Timeless Elegance</h1>
          <p>Explore our exquisite collection of handcrafted jewelry</p>
          <Link to="/products" className="hero-btn">Shop Now</Link>
        </div>
      </section>

      <section className="featured">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="featured-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            {['Necklaces', 'Earrings', 'Rings', 'Bracelets'].map(category => (
              <Link to={`/products?category=${category}`} key={category} className="category-card">
                <h3>{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;