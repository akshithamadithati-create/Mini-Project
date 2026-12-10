
import { useEffect, useState } from "react";
import type { Hotel } from "../types";
import { Link } from "react-router-dom";
import "./HotelList.css";

function HotelList() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [maxPrice, setMaxPrice] = useState(12000);

  async function fetchHotels() {
    try {
      setLoading(true);
      setError("");
      
      const response = await fetch("/hotels.json");

      if (!response.ok) {
        throw new Error("Failed to fetch hotels");
      }

      const data: Hotel[] = await response.json();
      setHotels(data);
    } catch {
      setError("Unable to load hotels. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHotels();
  }, []);

  const filteredHotels = hotels
    .filter((hotel) => selectedCity === "All" || hotel.city === selectedCity)
    .filter((hotel) => hotel.pricePerNight <= maxPrice);

  if (loading) {
    return <div className="page-message">Loading hotels...</div>;
  }

  if (error) {
    return (
      <div className="page-message">
        <p>{error}</p>
        <button className="primary-button" onClick={fetchHotels}>
          Retry
        </button>
      </div>
    );
  }

  if (hotels.length === 0) {
    return <div className="page-message">No hotels available.</div>;
  }

  return (
    <main className="hotel-page">
      <section className="hotel-heading">
        <p className="eyebrow">FIND YOUR PERFECT STAY</p>
        <h1>Discover Amazing Hotels</h1>
        <p>Explore comfortable stays for your next adventure.</p>
      </section>

      <section className="filter-panel">
        <div className="filter-group">
          <label htmlFor="city">Destination</label>
          <select
            id="city"
            value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value)}
          >
            <option value="All">All Cities</option>
            <option value="Goa">Goa</option>
            <option value="Manali">Manali</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Ooty">Ooty</option>
          </select>
        </div>

        <div className="filter-group price-filter">
          <label htmlFor="price">
            Maximum Price: ₹{maxPrice.toLocaleString("en-IN")}
          </label>
          <input
            id="price"
            type="range"
            min="1500"
            max="12000"
            step="500"
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
          />
        </div>
      </section>

      <div className="results-heading">
        <h2>Available Hotels</h2>
        <span>{filteredHotels.length} hotels found</span>
      </div>

      {filteredHotels.length === 0 ? (
        <p className="empty-results">
          No hotels found. Try changing your filters.
        </p>
      ) : (
        <section className="hotel-grid">
          {filteredHotels.map((hotel) => (
            <article className="hotel-card" key={hotel.id}>
              <div className="hotel-image-placeholder">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  onError={(event) => {
                    event.currentTarget.src =
                      "https://placehold.co/800x500?text=Hotel+Image";
                  }}
                />
              </div>

              <div className="hotel-card-content">
                <div className="hotel-location">
                  <span>📍 {hotel.city}</span>
                  <span className="hotel-rating">
                    ⭐ {hotel.rating ?? "Not rated"}
                  </span>
                </div>

                <h3>{hotel.name}</h3>

                <div className="hotel-card-footer">
                  <p>
                    <strong>
                      ₹{hotel.pricePerNight.toLocaleString("en-IN")}
                    </strong>
                    <span> / night</span>
                  </p>

                  <Link
                    className="details-button"
                    to={`/hotels/${hotel.id}`}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default HotelList;
