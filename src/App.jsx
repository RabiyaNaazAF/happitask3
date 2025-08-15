 import React, { useState } from "react";

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(
    "https://media.istockphoto.com/photos/almond-milk-with-a-heap-of-almonds-picture-id498302486?k=6&m=498302486&s=612x612&w=0&h=7k7q91dc1uhIPQRvTRJ5myOmekZx9U3ogl6eg3hgMV8="
  );
  

  const galleryImages = [
    "https://www.bing.com/th/id/OIP.BRzvM1IeoWounlss8p8RhwHaFc?w=265&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2",
    "https://www.bing.com/th/id/OIP.J38L0x6j3otsVmfAANmFVQHaHa?w=195&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2",
    "data:image/webp;base64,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"
  ];
 const [showMoreInfo, setShowMoreInfo] = useState(false);
  return (
    <div style={styles.page}>
       <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 shadow-sm border-b">
        <h1 className="text-3xl font-bold text-green-600">Happibara</h1>
        <div className="flex items-center gap-6">
          <button className="text-sm font-medium">Login</button>
          <button className="bg-green-600 text-white px-5 py-2 rounded-md text-sm font-medium">My Cart</button>
        </div>
      </header>
      {/* Product Hero */}
      <div style={styles.heroSection}>
        <div style={styles.imageSection}>
          <img src={selectedImage} alt="Almond Milk" style={styles.mainImage} />
          <div style={styles.badges}>
            <span style={{ ...styles.badge, background: "#28a745" }}>Express</span>
            <span style={{ ...styles.badge, background: "#ff9800" }}>Deal</span>
            <span style={{ ...styles.badge, background: "#4caf50" }}>Vegan Verified</span>
          </div>
          <div style={styles.gallery}>
            {galleryImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="Thumbnail"
                style={{
                  ...styles.thumbnail,
                  border:
                    selectedImage === img ? "2px solid #4caf50" : "2px solid transparent"
                }}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div style={styles.infoSection}>
          <h2>Almond Milk – Unsweetened 1L | Vegan Verified</h2>
          <p>⭐ 4.8 (1,250 ratings) | <span style={styles.highlight}>Bestseller in Plant Milks</span></p>
          <h3 style={styles.price}>₹230 <span style={styles.mrp}>₹250</span> – Save ₹20 🎉</h3>
          <p style={styles.delivery}>Delivery ETA: <b>Today by 7PM</b></p>

          {/* Buttons */}
          <div style={styles.buttons}>
            <button style={{ ...styles.btn, background: "#28a745" }}>🛒 Add to Cart</button>
            <button style={{ ...styles.btn, background: "#ff5722" }}>⚡ Buy Now</button>
            <button style={{ ...styles.btn, background: "#e91e63" }}>💚 Add to Wishlist</button>
          </div>

          {/* Why You'll Love It */}
          <div style={styles.loveIt}>
            <h4>Why You’ll Love It</h4>
            <ul>
              <li>✅ Vegan Verified</li>
              <li>🌾 Gluten-Free</li>
              <li>🚫 No Added Sugar</li>
              <li>♻ Recyclable Packaging</li>
            </ul>
          </div>
         
         <div style={styles.loveIt}>
            <h4>Why shop from blinkit?</h4>
            <ul>
              <li>✅ Superfast Delivery <br />
Get your order delivered to your doorstep at the earliest from dark stores near you.</li>
              <li>✅ 	
Best Prices & Offers <br />
Best price destination with offers directly from the manufacturers.</li>
              <li>✅	
Wide Assortment
Choose from 5000+ products across food, personal care, household & other categories.</li>
              
            </ul>
          </div>
          
        </div>
      </div>

     {/* Description */}
      <div style={styles.section}>
        <h3>Description</h3>
        <p>
          "Creamy, nutty, and dairy-free. Your coffee’s new BFF, your smoothie’s soulmate."
        </p>
        <p><b>Key Details:</b></p>
        <ul>
          <li>Vegan Verified ✅</li>
          <li>Gluten-Free</li>
          <li>No Added Sugar</li>
          <li>Shelf Life: 6 months</li>
          <li>Packaging: Tetra Pack (Recyclable)</li>
        </ul>
      </div>
            <button
              onClick={() => setShowMoreInfo(!showMoreInfo)}
              style={{ marginTop: '1rem', color: '#16a34a', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              {showMoreInfo ? "Hide Info" : "More Info (Nutrition & Reviews)"}
            </button>

            {showMoreInfo && (
              <div style={{ marginTop: '1rem', borderTop: '1px solid #e5e7eb', paddingTop: '1rem', fontSize: '0.875rem', color: '#374151' }}>
                <div>
                  <h4 style={{ fontWeight: '600' }}>Nutrition Information (per 100g)</h4>
                  <table style={{ marginTop: '0.5rem', width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      <tr><td style={{ paddingRight: '1rem' }}>Energy</td><td>110 kcal</td></tr>
                      <tr><td style={{ paddingRight: '1rem' }}>Protein</td><td>1g</td></tr>
                      <tr><td style={{ paddingRight: '1rem' }}>Carbohydrates</td><td>26g (Sugars: 24g)</td></tr>
                      <tr><td style={{ paddingRight: '1rem' }}>Fat</td><td>0.1g</td></tr>
                      <tr><td style={{ paddingRight: '1rem' }}>Sodium</td><td>900mg</td></tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <h4 style={{ fontWeight: '600' }}>Customer Reviews</h4>
                  <div style={{ marginTop: '0.5rem', display: 'grid', gap: '0.5rem' }}>
                    <div style={{ padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.375rem', border: '1px solid #e5e7eb' }}>
                      "Tastes fresh and tangy, perfect for snacks!" – Asha
                    </div>
                    <div style={{ padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.375rem', border: '1px solid #e5e7eb' }}>
                      "Good value for money." – Rohan
                    </div>
                  </div>
                </div>
              </div>
            )}
          

    </div>
    </div>
  );
}

// Inline CSS
const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    background: "#f9f9f9",
    color: "#333"
  },
  heroSection: {
    display: "flex",
    gap: "20px",
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px"
  },
  imageSection: { flex: 1, textAlign: "center" },
  mainImage: { width: "100%", borderRadius: "8px" },
  badges: { display: "flex", gap: "8px", marginTop: "10px", justifyContent: "center" },
  badge: { color: "#fff", padding: "5px 10px", borderRadius: "5px", fontSize: "12px" },
  gallery: { display: "flex", gap: "8px", marginTop: "10px", justifyContent: "center" },
  thumbnail: { width: "60px", height: "60px", borderRadius: "5px", cursor: "pointer" },
  infoSection: { flex: 1 },
  highlight: { color: "#ff9800", fontWeight: "bold" },
  price: { color: "#28a745" },
  mrp: { textDecoration: "line-through", color: "#777", marginLeft: "8px" },
  delivery: { color: "#e91e63" },
  buttons: { display: "flex", gap: "10px", margin: "15px 0" },
  btn: {
    flex: 1,
    padding: "10px",
    border: "none",
    color: "#fff",
    fontWeight: "bold",
    borderRadius: "5px",
    cursor: "pointer"
  },
  loveIt: { marginTop: "20px" },
  section: {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px"
  },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "10px" },
  tableThTd: { border: "1px solid #ccc", padding: "8px" }
};  