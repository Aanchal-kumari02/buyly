import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Featured products data (showing all 5 products for grid)
  const featuredProducts = [
    {
      id: 1,
      name: 'Sujata Heat Convector | Room Heater for Bedroom',
      price: '₹2,070',
      originalPrice: '₹3,600',
      discount: '43% OFF',
      image: '/images/71hcHzeTJiL._SX679_.jpg',
      badge: "Amazon's Choice",
      rating: 4.0,
      reviews: 96
    },
    {
      id: 2,
      name: 'DOCAT Microfiber Cleaning Cloth Roll',
      price: '₹283',
      originalPrice: '₹999',
      discount: '72% OFF',
      image: '/images/610QgwKrmHL._SL1000_.jpg',
      badge: "Amazon's Choice",
      dealBadge: 'Limited time deal',
      rating: 4.6,
      reviews: 152
    },
    {
      id: 3,
      name: 'BLACK OLIVE® Electric Heating Pad',
      price: '₹259',
      originalPrice: '₹1,999',
      discount: '87% OFF',
      image: '/images/51DRGxydIOL._SX522_.jpg',
      badge: "Best Seller",
      rating: 3.9,
      reviews: 26884
    },
    {
      id: 4,
      name: 'RI And RA LED Desk Table Lamp',
      price: '₹300',
      originalPrice: '₹599',
      discount: '49% OFF',
      image: '/images/ri-ra-led-desk-table-lamp-with-pencil-sharpener-pen-holder-original-imahge5ramyeyhbf.jpg',
      rating: 4.0,
      reviews: 0
    },
    {
      id: 5,
      name: 'Onik Sharma Electric Aroma Oil Diffuser',
      price: '₹191',
      originalPrice: '₹999',
      discount: '80% OFF',
      image: '/images/the-oniks-kapoor-dani-electric-aroma-oil-diffuser-camphor-original-imagzzhdptqgpaux.jpg',
      rating: 4.0,
      reviews: 216
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };
  return (
    <div className="home">
      <section className="hero">
        <div className="container-fluid">
          <div className="hero-content-modern">
            <div className="hero-center">
              <h1 className="hero-title-modern">
                Elevate Your Style With <span className="bold-accent">Bold Products</span>
              </h1>
              <div className="hero-image-grid">
                {featuredProducts.map((product, idx) => (
                  <div 
                    key={product.id} 
                    className="hero-grid-item" 
                    style={{animationDelay: `${idx * 0.1}s`}}
                    onClick={() => handleProductClick(product.id)}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div className="grid-fallback" style={{display: 'none'}}>🔥</div>
                  </div>
                ))}
                {/* Add one more placeholder to make 6 items */}
                <div className="hero-grid-item placeholder" style={{animationDelay: '0.5s'}}>
                  <div className="grid-fallback">+</div>
                </div>
              </div>
              <Link to="/products" className="btn-explore-collections">
                Explore Collections
                <span className="arrow-icon">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="container-fluid">
          <h2 className="section-title">Featured Products</h2>
          <div className="carousel-container">
            <button className="carousel-btn carousel-prev" onClick={goToPrevious}>
              ‹
            </button>
            <div className="carousel-wrapper">
              <div 
                className="carousel-slides" 
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {featuredProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="carousel-slide"
                    onClick={() => handleProductClick(product.id)}
                  >
                    <div className="featured-product-card">
                      {product.badge && (
                        <div className={`featured-badge ${
                          product.badge === "Amazon's Choice" ? 'amazon-choice' : 
                          product.badge === "Best Seller" ? 'best-seller' : ''
                        }`}>
                          {product.badge}
                        </div>
                      )}
                      {product.dealBadge && (
                        <div className="featured-badge deal-badge">{product.dealBadge}</div>
                      )}
                      <div className="featured-product-image">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextElementSibling.style.display = 'flex';
                          }}
                        />
                        <div className="featured-image-fallback" style={{display: 'none'}}>
                          <span>🔥</span>
                        </div>
                      </div>
                      <div className="featured-product-info">
                        <h3 className="featured-product-name">{product.name}</h3>
                        <div className="featured-rating">
                          {'⭐'.repeat(Math.floor(product.rating))}
                          <span>{product.rating}</span>
                          <span className="featured-reviews">({product.reviews} reviews)</span>
                        </div>
                        <div className="featured-pricing">
                          <span className="featured-price">{product.price}</span>
                          <span className="featured-original-price">{product.originalPrice}</span>
                          <span className="featured-discount">{product.discount}</span>
                        </div>
                        <button 
                          className="btn-featured-view"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleProductClick(product.id);
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button className="carousel-btn carousel-next" onClick={goToNext}>
              ›
            </button>
            <div className="carousel-dots">
              {featuredProducts.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${currentSlide === index ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container-fluid">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Curated Selection</h3>
              <p>Hand-picked products from trusted brands and verified sellers</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💎</div>
              <h3>Exclusive Deals</h3>
              <p>Access to special discounts and limited-time offers</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Quick checkout and fast shipping to your doorstep</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Shopping</h3>
              <p>Your data and payments are protected with industry-leading security</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;

