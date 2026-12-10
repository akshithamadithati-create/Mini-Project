
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Hotel } from "../types";
import { useCart } from "../context/CartContext";
import "./HotelDetails.css";

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHotel() {
      try {
        const response = await fetch("/hotels.json");

        if (!response.ok) {
          throw new Error("Failed to fetch hotels");
        }

        const data: Hotel[] = await response.json();
        const selectedHotel = data.find((item) => item.id === Number(id));

        setHotel(selectedHotel ?? null);
      } catch (error) {
        console.error("Error loading hotel:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchHotel();
  }, [id]);

  if (loading) {
    return <div className="details-message">Loading hotel details...</div>;
  }

  if (!hotel) {
    return (
      <div className="details-message">
        <h2>Hotel not found.</h2>
        <button onClick={() => navigate("/")}>Back to Hotels</button>
      </div>
    );
  }

  return (
    <main className="details-page">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Back to Hotels
      </button>

      <section className="details-card">
        <div className="details-image">
          <img
            src={hotel.image}
            alt={hotel.name}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/1000x600?text=Hotel+Image";
            }}
          />
        </div>

        <div className="details-content">
          <span className="details-location">📍 {hotel.city}</span>

          <h1>{hotel.name}</h1>

          <div className="details-rating">
            ⭐ {hotel.rating ?? "Not rated"}
          </div>

          <div className="details-price">
            <strong>
              ₹{hotel.pricePerNight.toLocaleString("en-IN")}
            </strong>
            <span> / night</span>
          </div>

          <div className="details-divider"></div>

          <h2>About This Stay</h2>
          <p className="details-description">
            Enjoy a comfortable stay at {hotel.name}, located in {hotel.city}.
            Explore the amenities and make your next trip memorable.
          </p>

          <h2>Hotel Amenities</h2>

          <div className="amenities-list">
            {hotel.amenities.map((amenity) => (
              <span className="amenity-item" key={amenity}>
                ✓ {amenity}
              </span>
            ))}
          </div>

          <button
            className="add-cart-button"
            onClick={() => {
              addToCart(hotel.id);
              navigate("/cart");
            }}
          >
            Add to Cart
          </button>
        </div>
      </section>
    </main>
  );
}

export default HotelDetails;
