import { useMemo, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import heroImage from "./assets/banner.png";
import packageIcon from "./assets/package.png";
import rocketIcon from "./assets/rocket.png";
import userIcon from "./assets/user.png";
import playIcon from "./assets/play.png";

function App() {
  const products = [
    {
      id: 1,
      name: "AI Writing Pro",
      description:
        "Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.",
      price: 29,
      period: "monthly",
      tag: "best seller",
      tagType: "Best Seller",
      features: [
        "Unlimited AI generations",
        "50+ writing templates",
        "Grammar checker",
      ],
      icon: packageIcon,
    },
    {
      id: 2,
      name: "Design Templates Pack",
      description:
        "2000+ premium templates for social media, presentations, and marketing materials.",
      price: 49,
      period: "one-time",
      tag: "popular",
      tagType: "Popular",
      features: [
        "2000+ templates",
        "Monthly updates",
        "Commercial license",
      ],
      icon: rocketIcon,
    },
    {
      id: 3,
      name: "Premium Stock Assets",
      description:
        "Access millions of royalty-free photos, videos, and graphics for your projects.",
      price: 19,
      period: "monthly",
      tag: "new",
      tagType: "New",
      features: ["10M+ assets", "Commercial use", "No attribution"],
      icon: userIcon,
    },
    {
      id: 4,
      name: "Automation Toolkit",
      description:
        "Automate repetitive tasks and streamline your workflow with powerful tools.",
      price: 79,
      period: "monthly",
      tag: "popular",
      tagType: "Popular",
      features: ["50+ automations", "API access", "Custom workflows"],
      icon: playIcon,
    },
    {
      id: 5,
      name: "Resume Builder Pro",
      description:
        "Create professional resumes and cover letters that land interviews.",
      price: 15,
      period: "one-time",
      tag: "new",
      tagType: "New",
      features: ["100+ templates", "ATS optimization", "Export to PDF"],
      icon: packageIcon,
    },
    {
      id: 6,
      name: "Social Media Content Kit",
      description:
        "Complete toolkit for creating engaging social media content across all platforms.",
      price: 39,
      period: "monthly",
      tag: "best seller",
      tagType: "Best Seller",
      features: ["5000+ assets", "Scheduler included", "Analytics dashboard"],
      icon: rocketIcon,
    },
  ];

  const [activeTab, setActiveTab] = useState("products");
  const [cart, setCart] = useState([]);
  const [addedButtonId, setAddedButtonId] = useState(null);

  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    setAddedButtonId(product.id);
    toast.success(`${product.name} added to cart`);

    setTimeout(() => {
      setAddedButtonId(null);
    }, 1200);
  };

  const removeFromCart = (indexToRemove) => {
    const removedItem = cart[indexToRemove];
    setCart((prev) => prev.filter((_, index) => index !== indexToRemove));
    toast.info(`${removedItem.name} removed from cart`);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.warning("Your cart is already empty.");
      return;
    }

    setCart([]);
    toast.success("Proceed to checkout complete. Cart cleared.");
  };

  const getTagClass = (tag) => {
    if (tag === "popular") return "tag popular";
    if (tag === "new") return "tag new";
    return "tag best";
  };

  return (
    <div className={`app ${activeTab === "cart" ? "cart-page" : ""}`}>
      <ToastContainer position="top-right" autoClose={1800} />

      {/* Navbar */}
      <header className="navbar">
        <div className="logo-text">DigiTools</div>

        <nav className="nav-links">
          <a href="#products-section">Products</a>
          <a href="#steps">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#footer">Testimonials</a>
          <a href="#footer">FAQ</a>
        </nav>

        <div className="nav-actions">
          <button
            className="cart-indicator"
            title="Cart"
            onClick={() => setActiveTab("cart")}
          >
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cart.length}</span>
          </button>

          <button className="login-btn">Login</button>

          <button className="get-started-btn">Get Started</button>
        </div>
      </header>

      {activeTab === "products" && (
        <>
          {/* Banner */}
          <section className="banner" id="home">
            <div className="banner-content">
              <div className="hero-badge">New: AI-Powered Tools Available</div>

              <h1>Supercharge Your Digital Workflow</h1>

              <p>
                Access premium AI tools, design assets, templates, and
                productivity software all in one place. Start creating faster
                today.
              </p>

              <div className="banner-buttons">
                <button
                  className="primary-btn"
                  onClick={() => setActiveTab("products")}
                >
                  Explore Products
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => setActiveTab("cart")}
                >
                  Watch Demo
                </button>
              </div>
            </div>

            <div className="banner-image">
              <img src={heroImage} alt="Digital tools banner" />
            </div>
          </section>

          {/* Stats */}
          <section className="stats-section">
            <div className="stat-box">
              <h3>50K+</h3>
              <p>Active Users</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <h3>200+</h3>
              <p>Premium Tools</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <h3>4.9</h3>
              <p>Rating</p>
            </div>
          </section>
        </>
      )}

      {/* Main Header */}
      <section className="main-header-section">
        <h2>Premium Digital Tools</h2>
        <p>
          Choose from our curated collection of premium digital products
          designed to boost your productivity and creativity.
        </p>

        <div className="toggle-buttons">
          <button
            className={activeTab === "products" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>

          <button
            className={activeTab === "cart" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setActiveTab("cart")}
          >
            Cart ({cart.length})
          </button>
        </div>
      </section>

      {/* Products / Cart */}
      <section className="main-section" id="products-section">
        {activeTab === "products" ? (
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-top">
                  <div className="product-icon-wrap">
                    <img
                      src={product.icon}
                      alt={product.name}
                      className="product-icon"
                    />
                  </div>
                  <span className={getTagClass(product.tag)}>
                    {product.tagType}
                  </span>
                </div>

                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <div className="price-row">
                  <h4>${product.price}</h4>
                  <span>/ {product.period}</span>
                </div>

                <div className="feature-list">
                  {product.features.map((feature, index) => (
                    <p key={index}>✓ {feature}</p>
                  ))}
                </div>

                <button
                  className={`buy-btn ${addedButtonId === product.id ? "added" : ""}`}
                  onClick={() => addToCart(product)}
                >
                  {addedButtonId === product.id ? "Added to cart" : "Buy Now"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="cart-section">
            <div className="cart-header">
              <h2>Your Cart</h2>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty.</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item, index) => (
                    <div className="cart-item" key={`${item.id}-${index}`}>
                      <div className="cart-left">
                        <div className="cart-item-icon-wrap">
                          <img
                            src={item.icon}
                            alt={item.name}
                            className="cart-item-icon"
                          />
                        </div>
                        <div>
                          <h4>{item.name}</h4>
                          <p>${item.price}</p>
                        </div>
                      </div>

                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <span>Total</span>
                  <h3>${totalPrice}</h3>
                </div>

                <button className="checkout-btn" onClick={handleCheckout}>
                  Proceed To Checkout
                </button>
              </>
            )}
          </div>
        )}
      </section>

      {activeTab === "products" && (
        <>
          {/* Steps */}
          <section className="steps-section" id="steps">
            <div className="section-heading">
              <h2>Get Started In 3 Steps</h2>
              <p>Start using premium digital tools in minutes, not hours.</p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <div className="step-number">01</div>
                <div className="step-icon">👤</div>
                <h3>Create Account</h3>
                <p>
                  Sign up for free in seconds. No credit card required to get
                  started.
                </p>
              </div>

              <div className="step-card">
                <div className="step-number">02</div>
                <div className="step-icon">📦</div>
                <h3>Choose Products</h3>
                <p>
                  Browse our catalog and select the tools that fit your needs.
                </p>
              </div>

              <div className="step-card">
                <div className="step-number">03</div>
                <div className="step-icon">🚀</div>
                <h3>Start Creating</h3>
                <p>
                  Download and start using your premium tools immediately.
                </p>
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className="pricing-section" id="pricing">
            <div className="section-heading">
              <h2>Simple, Transparent Pricing</h2>
              <p>
                Choose the plan that fits your needs. Upgrade or downgrade
                anytime.
              </p>
            </div>

            <div className="pricing-grid">
              <div className="pricing-card">
                <h3>Starter</h3>
                <p className="pricing-sub">Perfect for getting started</p>
                <h2>
                  $0<span>/Month</span>
                </h2>
                <ul>
                  <li>✓ Access to 10 free tools</li>
                  <li>✓ Basic templates</li>
                  <li>✓ Community support</li>
                  <li>✓ 1 project per month</li>
                </ul>
                <button className="pricing-btn">Get Started Free</button>
              </div>

              <div className="pricing-card featured-plan">
                <div className="featured-label">Most Popular</div>
                <h3>Pro</h3>
                <p className="pricing-sub">Best for professionals</p>
                <h2>
                  $29<span>/Month</span>
                </h2>
                <ul>
                  <li>✓ Access to all premium tools</li>
                  <li>✓ Unlimited templates</li>
                  <li>✓ Priority support</li>
                  <li>✓ Unlimited projects</li>
                  <li>✓ Cloud sync</li>
                  <li>✓ Advanced analytics</li>
                </ul>
                <button className="pricing-btn white-btn">Start Pro Trial</button>
              </div>

              <div className="pricing-card">
                <h3>Enterprise</h3>
                <p className="pricing-sub">For teams and businesses</p>
                <h2>
                  $99<span>/Month</span>
                </h2>
                <ul>
                  <li>✓ Everything in Pro</li>
                  <li>✓ Team collaboration</li>
                  <li>✓ Custom integrations</li>
                  <li>✓ Dedicated support</li>
                  <li>✓ SLA guarantee</li>
                  <li>✓ Custom branding</li>
                </ul>
                <button className="pricing-btn">Contact Sales</button>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="cta-section">
            <h2>Ready To Transform Your Workflow?</h2>
            <p>
              Join thousands of professionals who are already using DigiTools to
              work smarter. Start your free trial today.
            </p>

            <div className="cta-buttons">
              <button className="cta-primary">Explore Products</button>
              <button className="cta-secondary">View Pricing</button>
            </div>

            <span className="cta-note">
              14-day free trial • No credit card required • Cancel anytime
            </span>
          </section>

          {/* Footer */}
          <footer className="footer" id="footer">
            <div className="footer-top">
              <div className="footer-brand">
                <h2>DigiTools</h2>
                <p>
                  Premium digital tools for creators, professionals, and
                  businesses. Work smarter with our suite of powerful tools.
                </p>
              </div>

              <div className="footer-column">
                <h4>Product</h4>
                <a href="#products-section">Features</a>
                <a href="#pricing">Pricing</a>
                <a href="#products-section">Templates</a>
                <a href="#products-section">Integrations</a>
              </div>

              <div className="footer-column">
                <h4>Company</h4>
                <a href="#footer">About</a>
                <a href="#footer">Blog</a>
                <a href="#footer">Careers</a>
                <a href="#footer">Press</a>
              </div>

              <div className="footer-column">
                <h4>Resources</h4>
                <a href="#footer">Documentation</a>
                <a href="#footer">Help Center</a>
                <a href="#footer">Community</a>
                <a href="#footer">Contact</a>
              </div>

              <div className="footer-column">
                <h4>Social Links</h4>
                <div className="social-icons">
                  <span>◉</span>
                  <span>◉</span>
                  <span>◉</span>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <p>© 2026 DigiTools. All rights reserved.</p>

              <div className="footer-bottom-links">
                <a href="#footer">Privacy Policy</a>
                <a href="#footer">Terms of Service</a>
                <a href="#footer">Cookies</a>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
