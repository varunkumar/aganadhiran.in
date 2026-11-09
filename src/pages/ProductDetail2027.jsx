import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import imgMain from '../assets/images/products/calendar-2027-1-main.jpg';
import imgJackal from '../assets/images/products/calendar-2027-2-jackal.jpg';
import imgJun from '../assets/images/products/calendar-2027-3-jun.jpg';
import imgApr from '../assets/images/products/calendar-2027-4-apr.jpg';
import imgSep from '../assets/images/products/calendar-2027-5-sep.jpg';
import imgLast from '../assets/images/products/calendar-2027-6-last.jpg';
import { calendar2027 } from '../data/calendar2027';
import { trackOrderClick, trackProductView } from '../utils/analytics';

const PRODUCT_ID = 'wildlife-calendar-2027';
const PRODUCT_NAME = 'Wildlife Desk Calendar 2027';
const PRICE = 590;
const AMAZON_URL = 'https://www.amazon.in/dp/B0HQVKNPFZ';
const RAZORPAY_URL = 'https://pages.razorpay.com/pl_Ty1moajGEQUvJx/view';

const images = [
  { src: imgMain, alt: 'Wildlife Desk Calendar 2027 cover' },
  { src: imgJackal, alt: 'July 2027 page: Golden Jackal, Pulicat Lake' },
  { src: imgJun, alt: 'June 2027 page' },
  { src: imgApr, alt: 'April 2027 page: Spot-billed Pelican, Pulicat Lake' },
  { src: imgSep, alt: 'September 2027 page' },
  { src: imgLast, alt: 'December 2027 page with size and features' },
];

function ProductDetail2027() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    document.title = `${PRODUCT_NAME} | Aganadhiram Creations`;
    trackProductView(PRODUCT_ID, PRODUCT_NAME);

    if (!RAZORPAY_URL) return;
    const existingScript = document.getElementById('razorpay-embed-btn-js');
    if (!existingScript) {
      const script = document.createElement('script');
      script.defer = true;
      script.id = 'razorpay-embed-btn-js';
      script.src = 'https://cdn.razorpay.com/static/embed_btn/bundle.js';
      document.body.appendChild(script);
    } else {
      const rzp = window['__rzp__'];
      if (rzp && rzp.init) rzp.init();
    }
  }, []);

  return (
    <>
      <div className="product-detail">
        <div className="container">
          <nav className="product-detail__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span> / </span>
            <Link to="/products">Shop</Link>
            <span> / </span>
            <span>{PRODUCT_NAME}</span>
          </nav>

          <div className="product-detail__grid">
            <div className="product-detail__gallery">
              <img
                src={images[activeImage].src}
                alt={images[activeImage].alt}
                className="product-detail__main-image"
              />
              <div className="product-detail__thumbnails">
                {images.map((image, index) => (
                  <img
                    key={index}
                    src={image.src}
                    alt={image.alt}
                    className={`product-detail__thumbnail ${index === activeImage ? 'product-detail__thumbnail--active' : ''}`}
                    onClick={() => setActiveImage(index)}
                  />
                ))}
              </div>
            </div>

            <div className="product-detail__info">
              <p className="product-detail__category">Desk Calendar</p>
              <h1 className="product-detail__title">{PRODUCT_NAME}</h1>
              <p className="product-detail__price">₹{PRICE}</p>

              <p className="product-detail__description">{calendar2027.description}</p>

              <div className="product-detail__features">
                <h2 className="product-detail__features-title">Product Highlights</h2>
                <ul className="product-detail__features-list">
                  {calendar2027.features.map((f) => (
                    <li key={f.title} className="product-detail__feature">
                      <span className="product-detail__feature-icon">✓</span>
                      <span>
                        <strong>{f.title}:</strong> {f.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-detail__actions">
                <div className="product-detail__stock">
                  <span className="product-detail__stock-dot"></span>
                  <span>In Stock - Ready to Ship</span>
                </div>
              </div>

              <div className="product-detail__buy-section">
                <p className="product-detail__shipping-info">
                  <strong>Shipping:</strong> Free shipping. Dispatched within 2-3 business days
                </p>

                <div className="product-detail__order-row">
                  {RAZORPAY_URL ? (
                    <div
                      className="razorpay-embed-btn"
                      data-url={RAZORPAY_URL}
                      data-text={`Order Now - ₹${PRICE}`}
                      data-color="#BA6118"
                      data-size="large"
                      onClick={() => trackOrderClick(PRODUCT_ID, PRODUCT_NAME, PRICE)}
                    ></div>
                  ) : (
                    <a
                      href="mailto:hello@aganadhiran.in?subject=Wildlife%20Desk%20Calendar%202027"
                      className="btn btn--primary btn--lg"
                    >
                      Email to Order - ₹{PRICE}
                    </a>
                  )}
                  <a
                    href={AMAZON_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--lg"
                    onClick={() => trackOrderClick(PRODUCT_ID, PRODUCT_NAME, PRICE)}
                  >
                    Also on Amazon
                  </a>
                </div>
                {RAZORPAY_URL && (
                  <p className="product-detail__payment-note">
                    Secure payment via RazorPay. UPI, Cards, Net Banking accepted.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section section--alt">
        <div className="container container--narrow">
          <div className="section__header">
            <h2 className="section__title">About This Calendar</h2>
          </div>
          <div className="product-description">
            <p>{calendar2027.description}</p>
            <p>
              <strong>Size:</strong> A5 landscape, 210 x 148 mm. <strong>Weight:</strong> 250 g.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetail2027;
