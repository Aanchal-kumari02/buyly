import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Product data - in a real app, this would come from an API or context
  const products = [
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
  ];

  const product = products.find(p => p.id === parseInt(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="container-fluid">
          <div className="product-not-found">
            <h2>Product not found</h2>
            <button onClick={() => navigate('/products')} className="btn-back">
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleImageChange = (index) => {
    setCurrentImageIndex(index);
  };

  const handleBuyNow = () => {
    if (product.affiliateLink && product.affiliateLink !== '#') {
      window.open(product.affiliateLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="product-detail-page">
      <div className="container-fluid">
        <button onClick={() => navigate('/products')} className="btn-back">
          ← Back to Products
        </button>
        
        <div className="product-detail-container">
          <div className="product-detail-images">
            <div className="main-image">
              <img 
                src={product.images && product.images.length > 0 
                  ? product.images[currentImageIndex] 
                  : product.image} 
                alt={product.name}
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentElement.querySelector('.image-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="image-fallback" style={{display: 'none'}}>
                <span style={{fontSize: '4rem'}}>🔥</span>
              </div>
            </div>
            {product.images && product.images.length > 1 && (
              <div className="thumbnail-images">
                {product.images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`thumbnail ${currentImageIndex === idx ? 'active' : ''}`}
                    onClick={() => handleImageChange(idx)}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <div className="detail-header">
              <span className="detail-category">{product.category}</span>
              <div className="badges-container">
                {product.badge && (
                  <div className={`detail-badge ${
                    product.badge === "Amazon's Choice" ? 'amazon-choice' : 
                    product.badge === "Best Seller" ? 'best-seller' : ''
                  }`}>
                    {product.badge}
                  </div>
                )}
                {product.dealBadge && (
                  <div className="detail-badge deal-badge">{product.dealBadge}</div>
                )}
              </div>
            </div>
            
            <h1 className="detail-name">{product.name}</h1>
            <p className="detail-description">{product.description}</p>

            {product.features && (
              <div className="detail-features">
                <h3>Key Features:</h3>
                <div className="features-list">
                  {product.features.map((feature, idx) => (
                    <span key={idx} className="feature-tag">{feature}</span>
                  ))}
                </div>
              </div>
            )}

            {product.sales && (
              <div className="detail-sales">{product.sales}</div>
            )}

            <div className="detail-rating-section">
              <div className="detail-rating">
                <div className="stars-container">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className={`star ${i < Math.floor(product.rating) ? 'filled' : i < product.rating ? 'half' : ''}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="rating-text">{product.rating}</span>
                {product.reviews && (
                  <span className="reviews-count">({product.reviews} reviews)</span>
                )}
              </div>
            </div>

            <div className="detail-pricing">
              <div className="price-row">
                <span className="detail-price">{product.price}</span>
                {product.discount && (
                  <span className="discount-badge">{product.discount}</span>
                )}
              </div>
              {product.originalPrice && (
                <div className="mrp-row">
                  <span className="mrp-label">M.R.P.:</span>
                  <span className="detail-original-price">{product.originalPrice}</span>
                </div>
              )}
            </div>

            {product.offers && product.offers.length > 0 && (
              <div className="detail-offers">
                <h3>Special Offers:</h3>
                <ul className="offers-list">
                  {product.offers.map((offer, idx) => (
                    <li key={idx}>{offer}</li>
                  ))}
                </ul>
              </div>
            )}

            <button className="btn-buy-now-detail" onClick={handleBuyNow}>
              {product.affiliateLink && product.affiliateLink.includes('amzn.to') 
                ? 'Buy Now on Amazon' 
                : product.affiliateLink && product.affiliateLink.includes('fktr.in')
                ? 'Buy Now on Flipkart'
                : 'Buy Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

