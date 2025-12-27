import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Products.css';

function Products() {
  const navigate = useNavigate();
  const [products] = useState([
    {
      id: 1,
      name: 'Sujata Heat Convector | Room Heater for Bedroom',
      price: '₹2,070',
      originalPrice: '₹3,600',
      discount: '43% OFF',
      image: '/images/71hcHzeTJiL._SX679_.jpg',
      images: [
        '/images/71hcHzeTJiL._SX679_.jpg',
        '/images/71I31W7T+CL._SX679_.jpg',
        '/images/71uxZbhhV8L._SX679_.jpg',
        '/images/71Yy4FzFxtL._SX679_.jpg'
      ],
      rating: 4.0,
      reviews: 96,
      category: 'Home & Kitchen',
      description: '2000W | Room Heater for Bedroom, Heater for Room in Winter, Fire Resistance PVC Wiring, Adjustable Height & Thermostat for Temperature Control',
      affiliateLink: 'https://amzn.to/3MSZSnd',
      features: ['2000W Power', 'Adjustable Height', 'Thermostat Control', 'Fire Resistance PVC Wiring', '1 Year Warranty'],
      badge: "Amazon's Choice",
      sales: '700+ bought in past month',
      offers: [
        'Up to ₹62.00 cashback as Amazon Pay Balance',
        'No Cost EMI available',
        'Up to ₹1,500.00 discount on select Credit Cards'
      ]
    },
    {
      id: 2,
      name: 'DOCAT Microfiber Cleaning Cloth Roll',
      price: '₹283',
      originalPrice: '₹999',
      discount: '72% OFF',
      image: '/images/610QgwKrmHL._SL1000_.jpg',
      images: [
        '/images/610QgwKrmHL._SL1000_.jpg',
        '/images/61cxVR5rMIL._SL1000_.jpg',
        '/images/61Jhzr4QcSL._SL1000_.jpg',
        '/images/61kkfzUlBGL._SL1000_.jpg',
        '/images/61o+3HOCbSL._SL1000_.jpg',
        '/images/61RxNmu2A0L._SL1000_.jpg',
        '/images/61wX0ZXYeOL._SL1000_.jpg'
      ],
      rating: 4.6,
      reviews: 152,
      category: 'Home & Kitchen',
      description: '25x25 cm, Reusable and Washable Tear-Away Kitchen Towel Roll, Very Soft Cleaning Cloths for Home, Kitchen, Office, Electronics, Car Cleaning (Grey, 20 Pack)',
      affiliateLink: 'https://amzn.to/4jf75tU',
      features: ['20 Pack', 'ECO FRIENDLY', 'WET/DRY USE', 'SUPER ABSORBENT', 'Reusable & Washable'],
      badge: "Amazon's Choice",
      sales: '2K+ bought in past month',
      dealBadge: 'Limited time deal',
      offers: [
        'Inclusive of all taxes',
        'Reusable and washable',
        'Perfect for multiple cleaning purposes'
      ]
    },
    {
      id: 3,
      name: 'BLACK OLIVE® Electric Heating Pad',
      price: '₹259',
      originalPrice: '₹1,999',
      discount: '87% OFF',
      image: '/images/51DRGxydIOL._SX522_.jpg',
      images: [
        '/images/51DRGxydIOL._SX522_.jpg',
        '/images/61Ug+gSj6fL._SX522_.jpg',
        '/images/715iiER8pHL._SX522_.jpg'
      ],
      rating: 3.9,
      reviews: 26884,
      category: 'Home & Kitchen',
      description: 'Heating Gel Bag For Pain Relief Electric Hot Pack For Menstrual/Period Cramps/Back/Muscle Pain Men & Women With Charging Cord & HandSleeve',
      affiliateLink: 'https://amzn.to/3LjkEfb',
      features: ['Electric Heating', 'Pain Relief', 'Charging Cord Included', 'HandSleeve Included', 'Multicolour'],
      badge: "Best Seller",
      sales: '10K+ bought in past month',
      offers: [
        'FREE delivery on first order',
        'Inclusive of all taxes',
        'Amazon Fulfilled'
      ]
    },
    {
      id: 4,
      name: 'RI And RA LED Desk Table Lamp with Pencil Sharpener & Pen Holder',
      price: '₹300',
      originalPrice: '₹599',
      discount: '49% OFF',
      image: '/images/ri-ra-led-desk-table-lamp-with-pencil-sharpener-pen-holder-original-imahge5ramyeyhbf.jpg',
      images: [
        '/images/ri-ra-led-desk-table-lamp-with-pencil-sharpener-pen-holder-original-imahge5ramyeyhbf.jpg',
        '/images/ri-ra-led-desk-table-lamp-with-pencil-sharpener-pen-holder-original-imahge5reseegvkb.jpg',
        '/images/ri-ra-led-desk-table-lamp-with-pencil-sharpener-pen-holder-original-imahge5reseegvkb (1).jpg',
        '/images/ri-ra-led-desk-table-lamp-with-pencil-sharpener-pen-holder-original-imahge5rabjpnnt8.webp'
      ],
      rating: 4.0,
      reviews: 0,
      category: 'Home & Kitchen',
      description: 'LED Desk Table Lamp with Pencil Sharpener & Pen Holder (Unicorn, Pink) Table Lamp (15 cm, Pink)',
      affiliateLink: 'https://fktr.in/CK8GnRI',
      features: ['LED Light', 'Pencil Sharpener', 'Pen Holder', 'Unicorn Design', 'Pink Color'],
      sales: 'New Arrival',
      offers: [
        'Special Price Get extra 14% off',
        'Bank Offer 5% cashback on Axis Bank Flipkart Debit Card',
        'Bank Offer 5% cashback on Flipkart SBI Credit Card'
      ]
    },
    {
      id: 5,
      name: 'Onik Sharma Electric Aroma Oil Diffuser Night Lamp',
      price: '₹191',
      originalPrice: '₹999',
      discount: '80% OFF',
      image: '/images/the-oniks-kapoor-dani-electric-aroma-oil-diffuser-camphor-original-imagzzhdptqgpaux.jpg',
      images: [
        '/images/the-oniks-kapoor-dani-electric-aroma-oil-diffuser-camphor-original-imagzzhdptqgpaux.jpg',
        '/images/the-oniks-kapoor-dani-electric-aroma-oil-diffuser-camphor-original-imagzzhdzkbn5ahv.jpg'
      ],
      rating: 4.0,
      reviews: 216,
      category: 'Home & Kitchen',
      description: 'The Oniks Kapoor Dani Electric Aroma Oil Diffuser Camphor Mosquito Bakhoor Night Lamp (8 cm, Multicolor)',
      affiliateLink: 'https://fktr.in/28PxcGL',
      features: ['Aroma Oil Diffuser', 'Night Lamp', 'Camphor & Mosquito Repellent', 'Multicolor', '8 cm Size'],
      sales: 'Popular Choice',
      offers: [
        '5% cashback on Axis Bank Flipkart Debit Card',
        '5% cashback on Flipkart SBI Credit Card',
        '10% off up to ₹1,250 on BOBCARD Transactions'
      ]
    },
    {
      id: 6,
      name: 'Amazon Brand - Presto! Garbage Bags | Medium | 180 Count | 30 Bags X 6 Rolls | 19 X 21 Inches | For Dry & Wet Waste | Black',
      price: '₹319',
      originalPrice: '₹458',
      discount: '30% OFF',
      image: '/images/presto-garbage-bags.jpg',
      images: [
        '/images/presto-garbage-bags.jpg',
        '/images/81jav88xkJL._SX679_.jpg',
        '/images/710UeBDiwLL._SX679_.jpg',
        '/images/71i9HdhgkrL._SX679_.jpg'
      ],
      rating: 4.4,
      reviews: 55480,
      category: 'Home & Kitchen',
      description: 'Amazon Brand - Presto! Garbage Bags | Medium | 180 Count | 30 Bags X 6 Rolls | 19 X 21 Inches | For Dry & Wet Waste | Black',
      affiliateLink: 'https://amzn.to/3YeraXu',
      features: ['180 Count', '30 Bags X 6 Rolls', '19 X 21 Inches', 'For Dry & Wet Waste', 'Black Color', 'Medium Size'],
      badge: "Best Seller",
      sales: '40K+ bought in past month',
      offers: [
        'Inclusive of all taxes',
        'Amazon Fulfilled',
        '30% discount on MRP'
      ]
    },
    {
      id: 7,
      name: 'AGARO Elite Lint Remover with Cord, for Woolen Sweaters, Blankets, Jackets/Burr Remover Pill Remover from Carpets, Curtains',
      price: '₹399',
      originalPrice: '₹699',
      discount: '43% OFF',
      image: '/images/agaro-elite-lint-remover.jpg',
      images: [
        '/images/agaro-elite-lint-remover.jpg',
        '/images/71Vs-gtbVcL._SX679_.jpg',
        '/images/81OUvoIh6JL._SY450_.jpg',
        '/images/611QCoMVLeL._SY450_.jpg',
        '/images/71T2M3bz77L._SY450_.jpg'
      ],
      rating: 4.3,
      reviews: 5544,
      category: 'Home & Kitchen',
      description: 'AGARO Elite Lint Remover with Cord, for Woolen Sweaters, Blankets, Jackets/Burr Remover Pill Remover from Carpets, Curtains. Efficiently removes fabric fluff, fuzz, bobbles, pills, burr from all types of garments, fabrics and restores to a fresh look.',
      affiliateLink: 'https://amzn.to/49rZZPg',
      features: ['6 Leaf Stainless Steel Blades', 'Honey Comb Mesh (3 Sizes)', '4 Feet Power Cord', '5W Power', '220-240V/~50Hz', '1 Year Warranty'],
      badge: "Best Seller",
      sales: '20K+ bought in past month',
      offers: [
        'Upto ₹11.00 cashback as Amazon Pay Balance',
        'Upto ₹1,500.00 discount on select Credit Cards',
        'Inclusive of all taxes',
        'Amazon Fulfilled'
      ]
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentImageIndex, setCurrentImageIndex] = useState({});

  const categories = ['All', 'Home & Kitchen'];

  const handleImageChange = (productId, direction) => {
    const product = products.find(p => p.id === productId);
    if (!product || !product.images || product.images.length <= 1) return;
    
    setCurrentImageIndex(prev => {
      const current = prev[productId] || 0;
      let newIndex;
      if (direction === 'next') {
        newIndex = (current + 1) % product.images.length;
      } else {
        newIndex = (current - 1 + product.images.length) % product.images.length;
      }
      return { ...prev, [productId]: newIndex };
    });
  };

  const getCurrentImage = (product) => {
    if (product.images && product.images.length > 0) {
      const index = currentImageIndex[product.id] || 0;
      return product.images[index];
    }
    return product.image;
  };

  const handleImageError = (e, product) => {
    e.target.style.display = 'none';
    const fallback = e.target.parentElement.querySelector('.product-emoji-fallback');
    const errorMsg = e.target.parentElement.querySelector('.image-error-msg');
    if (fallback) fallback.style.display = 'flex';
    if (errorMsg) errorMsg.style.display = 'block';
  };

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const handleCardClick = (product) => {
    navigate(`/product/${product.id}`);
  };

  const handleBuyNow = (e, product) => {
    e.stopPropagation();
    if (product.affiliateLink && product.affiliateLink !== '#') {
      window.open(product.affiliateLink, '_blank', 'noopener,noreferrer');
    } else {
      alert(`Redirecting to purchase ${product.name}...`);
    }
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <div className="container-fluid">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">Discover amazing deals on premium products</p>
        </div>
      </div>

      <div className="container-fluid">
        <div className="filter-section">
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              className="product-card"
              onClick={() => handleCardClick(product)}
            >
              {product.badge && (
                <div className={`product-badge ${
                  product.badge === "Amazon's Choice" ? 'amazon-choice' : 
                  product.badge === "Best Seller" ? 'best-seller' : ''
                }`}>
                  {product.badge}
                </div>
              )}
              {product.dealBadge && <div className="product-badge deal-badge">{product.dealBadge}</div>}
              {!product.badge && !product.dealBadge && <div className="product-badge">Best Deal</div>}
              <div className="product-image-container">
                {product.images && product.images.length > 1 ? (
                  <div className="product-image-gallery">
                    <img 
                      src={getCurrentImage(product)} 
                      alt={product.name}
                      className="product-img"
                      onError={(e) => handleImageError(e, product)}
                      loading="lazy"
                    />
                    <div className="product-emoji-fallback" style={{display: 'none'}}>
                      <span style={{fontSize: '4rem'}}>🔥</span>
                      <div className="image-error-msg" style={{display: 'none'}}>
                        Image not found
                        <br />
                        <small>Add images to /public/images/</small>
                      </div>
                    </div>
                    <button 
                      className="gallery-nav-btn gallery-prev"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleImageChange(product.id, 'prev');
                      }}
                      aria-label="Previous image"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6"/>
                      </svg>
                    </button>
                    <button 
                      className="gallery-nav-btn gallery-next"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleImageChange(product.id, 'next');
                      }}
                      aria-label="Next image"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6"/>
                      </svg>
                    </button>
                    <div className="gallery-dots">
                      {product.images.map((_, idx) => (
                        <button
                          key={idx}
                          className={`gallery-dot ${(currentImageIndex[product.id] || 0) === idx ? 'active' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(prev => ({ ...prev, [product.id]: idx }));
                          }}
                          aria-label={`Go to image ${idx + 1}`}
                        />
                      ))}
                    </div>
                    <div className="image-counter">
                      {(currentImageIndex[product.id] || 0) + 1} / {product.images.length}
                    </div>
                  </div>
                ) : product.image && product.image.startsWith('/') ? (
                  <div className="product-image">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-img"
                      onError={(e) => handleImageError(e, product)}
                      loading="lazy"
                    />
                    <div className="product-emoji-fallback" style={{display: 'none'}}>
                      <span style={{fontSize: '4rem'}}>🔥</span>
                      <div className="image-error-msg" style={{display: 'none'}}>
                        Image not found
                        <br />
                        <small>Add images to /public/images/</small>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="product-image">
                    <span className="product-emoji">{product.image || '🔥'}</span>
                  </div>
                )}
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  {'⭐'.repeat(Math.floor(product.rating))}
                  <span className="rating-text">{product.rating}</span>
                </div>
                <div className="product-pricing">
                  <div className="price-row">
                    <span className="product-price">{product.price}</span>
                    {product.discount && (
                      <span className="discount-badge">{product.discount}</span>
                    )}
                  </div>
                  {product.originalPrice && (
                    <span className="product-original-price">{product.originalPrice}</span>
                  )}
                </div>
                <button 
                  className="btn-view-details"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(product);
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;

