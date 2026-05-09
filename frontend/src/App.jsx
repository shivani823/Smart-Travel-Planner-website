import React, { useState } from "react";

function App() {
  const [page, setPage] = useState("home");

  const [trips, setTrips] = useState([]);

  const [form, setForm] = useState({
    destination: "",
    days: "",
    budget: ""
  });

  // 9 Travel Images
  const travelImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1519046904884-53103b34b206",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  ];

  // Smart Suggestion
  const getSuggestion = (budget) => {
    if (budget < 5000) return "🏕️ Budget Adventure";
    if (budget < 20000) return "🚗 Road Trip Escape";
    if (budget < 50000) return "✈️ Luxury Vacation";
    return "🌍 International Dream Tour";
  };

  // Random Image
  const getRandomImage = () => {
    return travelImages[
      Math.floor(Math.random() * travelImages.length)
    ];
  };

  // Add Trip
  const handleSubmit = (e) => {
    e.preventDefault();

    const newTrip = {
      ...form,
      suggestion: getSuggestion(Number(form.budget)),
      image: getRandomImage()
    };

    setTrips([...trips, newTrip]);

    setForm({
      destination: "",
      days: "",
      budget: ""
    });
  };

  return (
    <div style={styles.container}>
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <h1 style={styles.logo}>✈ Smart Travel Planner</h1>

        <div style={styles.navLinks}>
          <button
            style={styles.navButton}
            onClick={() => setPage("home")}
          >
            Home
          </button>

          <button
            style={styles.navButton}
            onClick={() => setPage("gallery")}
          >
            Gallery
          </button>

          <button
            style={styles.navButton}
            onClick={() => setPage("trips")}
          >
            Trips
          </button>

          <button
            style={styles.navButton}
            onClick={() => setPage("contact")}
          >
            Contact
          </button>
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <div style={styles.page}>
          <div style={styles.hero}>
            <div>
              <h1 style={styles.heroTitle}>
                Discover Your Dream 
              </h1>

              <p style={styles.heroText}>
                Explore amazing destinations, luxury
                vacations, colorful adventures and
                unforgettable memories with SmartPlanner.
              </p>

              <button style={styles.mainButton}>
                ✨ Explore Now
              </button>
            </div>

            <img
              src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
              alt=""
              style={styles.heroImage}
            />
          </div>

          {/* FEATURES */}
          <div style={styles.features}>
            <div style={styles.featureCard}>
              <h2>🗺 Smart Travel</h2>
              <p>Smart suggestions for your next trip.</p>
            </div>

            <div style={styles.featureCard}>
              <h2>📸 Beautiful Places</h2>
              <p>Explore colorful travel destinations.</p>
            </div>

            <div style={styles.featureCard}>
              <h2>✨ Luxury Experience</h2>
              <p>Modern UI with creative design.</p>
            </div>
          </div>
        </div>
      )}

      {/* GALLERY PAGE */}
      {page === "gallery" && (
        <div style={styles.page}>
          <h1 style={styles.pageTitle}>
            📸 Travel Gallery
          </h1>

          <div style={styles.galleryGrid}>
            {travelImages.map((img, index) => (
              <div key={index} style={styles.galleryCard}>
                <img
                  src={img}
                  alt=""
                  style={styles.galleryImage}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TRIPS PAGE */}
      {page === "trips" && (
        <div style={styles.page}>
          <h1 style={styles.pageTitle}>
            🌍 Plan Your Trip
          </h1>

          <div style={styles.formContainer}>
            <form onSubmit={handleSubmit}>
              <input
                style={styles.input}
                placeholder="Destination"
                value={form.destination}
                onChange={(e) =>
                  setForm({
                    ...form,
                    destination: e.target.value
                  })
                }
              />

              <input
                style={styles.input}
                type="number"
                placeholder="Days"
                value={form.days}
                onChange={(e) =>
                  setForm({
                    ...form,
                    days: e.target.value
                  })
                }
              />

              <input
                style={styles.input}
                type="number"
                placeholder="Budget"
                value={form.budget}
                onChange={(e) =>
                  setForm({
                    ...form,
                    budget: e.target.value
                  })
                }
              />

              <button style={styles.mainButton}>
                🚀 Add Trip
              </button>
            </form>
          </div>

          {/* TRIP CARDS */}
          <div style={styles.tripContainer}>
            {trips.map((trip, index) => (
              <div key={index} style={styles.tripCard}>
                <img
                  src={trip.image}
                  alt=""
                  style={styles.tripImage}
                />

                <div style={styles.tripContent}>
                  <h2>{trip.destination}</h2>

                  <p>📅 {trip.days} Days</p>

                  <p>💰 ₹{trip.budget}</p>

                  <p style={styles.suggestion}>
                    {trip.suggestion}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONTACT PAGE */}
      {page === "contact" && (
        <div style={styles.page}>
          <h1 style={styles.pageTitle}>
            📞 Contact Us
          </h1>

          <div style={styles.contactContainer}>
            <div style={styles.contactCard}>
              <h2>📧 Email</h2>
              <p>smartplanner@gmail.com</p>
            </div>

            <div style={styles.contactCard}>
              <h2>📱 Phone</h2>
              <p>+91 9876543210</p>
            </div>

            <div style={styles.contactCard}>
              <h2>📍 Location</h2>
              <p>India 🌏</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// STYLES
const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Arial",
    background:
      "linear-gradient(135deg, #001f3f, #003566, #00509d, #0077b6, #00b4d8)",
    backgroundAttachment: "fixed"
  },

  // RED NAVBAR
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background:
      "linear-gradient(to right,#ff0000,#ff4d4d,#ff1a1a)",
    padding: "15px 30px",
    borderRadius: "18px",
    marginBottom: "40px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
  },

  logo: {
    color: "white",
    fontSize: "30px",
    fontWeight: "bold"
  },

  navLinks: {
    display: "flex",
    gap: "15px"
  },

  navButton: {
    background: "rgba(255,255,255,0.2)",
    border: "none",
    color: "white",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold"
  },

  page: {
    color: "white"
  },

  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap"
  },

  heroTitle: {
    fontSize: "55px",
    maxWidth: "600px"
  },

  heroText: {
    color: "#ffffff",
    fontSize: "18px",
    maxWidth: "500px",
    lineHeight: "1.6"
  },

  heroImage: {
    width: "250px"
  },

  mainButton: {
    marginTop: "20px",
    padding: "12px 24px",
    background:
      "linear-gradient(to right,#ff0000,#ff4d4d)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  features: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap",
    marginTop: "50px",
    justifyContent: "center"
  },

  featureCard: {
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    borderRadius: "15px",
    width: "280px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  },

  pageTitle: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "45px"
  },

  galleryGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px"
  },

  galleryCard: {
    overflow: "hidden",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  },

  galleryImage: {
    width: "100%",
    height: "220px",
    objectFit: "cover"
  },

  formContainer: {
    textAlign: "center",
    marginBottom: "40px"
  },

  input: {
    width: "220px",
    padding: "12px",
    margin: "10px",
    borderRadius: "10px",
    border: "none",
    outline: "none"
  },

  tripContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px"
  },

  tripCard: {
    width: "300px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  },

  tripImage: {
    width: "100%",
    height: "200px",
    objectFit: "cover"
  },

  tripContent: {
    padding: "20px",
    color: "white"
  },

  suggestion: {
    color: "#ffb3b3",
    fontWeight: "bold"
  },

  contactContainer: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap",
    justifyContent: "center"
  },

  contactCard: {
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    width: "250px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  }
};

export default App;
