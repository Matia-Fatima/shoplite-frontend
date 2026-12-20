
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://shoplite-api-matia-c0gharg9adeydha2.westus3-01.azurewebsites.net";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch products");
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch(() => setError("Unable to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <div className="app">
      <header className="navbar">
        <h1>ShopLite<span>.</span></h1>
        <p>Simple shopping, smart choices.</p>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">WELCOME TO SHOPLITE</p>
          <h2>Find what you need.<br />Love what you buy.</h2>
          <p>Explore our collection of everyday essentials.</p>
        </div>
      </section>

      <main className="products-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        {loading && <p>Loading products...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-icon">🛍️</div>
                <p className="category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="price">
                  Rs. {Number(product.price).toLocaleString("en-PK")}
                </p>
                <span className={product.inStock ? "in-stock" : "out-stock"}>
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
                {product.sizes && (
                  <p className="extra">Sizes: {product.sizes.join(", ")}</p>
                )}
                {product.color && (
                  <p className="extra">Color: {product.color}</p>
                )}
              </article>
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p>No products found in this category.</p>
        )}
      </main>

      <footer>© 2026 ShopLite. All rights reserved.</footer>
    </div>
  );
}

export default App;
