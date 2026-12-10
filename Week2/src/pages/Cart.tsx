
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import type { Hotel } from '../types';
import { useCart } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateNights } = useCart();

  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHotels() {
      try {
        const response = await fetch('/hotels.json');

        if (!response.ok) {
          throw new Error('Unable to load hotels');
        }

        const data: Hotel[] = await response.json();
        setHotels(data);
      } catch (error) {
        console.error('Error loading hotels:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchHotels();
  }, []);

  if (loading) {
    return <p className="cart-message">Loading your cart...</p>;
  }

  const cartHotels = cartItems.map((item) => ({
    ...item,
    hotel: hotels.find((hotel) => hotel.id === item.hotelId),
  }));

  const total = cartHotels.reduce((sum, item) => {
    return sum + (item.hotel?.pricePerNight ?? 0) * item.nights;
  }, 0);

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <section className="empty-cart">
          <div className="empty-cart-icon">🛍️</div>
          <h1>Your cart is empty</h1>
          <p>You haven't added any hotels to your booking yet.</p>
          <button
            className="primary-button"
            onClick={() => navigate('/')}
          >
            Explore Hotels
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <p className="eyebrow">YOUR TRIP, YOUR WAY</p>
        <h1>Your Booking Cart</h1>
        <p>Review your selected stays before checkout.</p>
      </div>

      <div className="cart-layout">
        <section className="cart-items">
          {cartHotels.map((item) => (
            <article className="cart-card" key={item.hotelId}>
              {item.hotel ? (
                <>
                  <img
                    className="cart-hotel-image"
                    src={item.hotel.image}
                    alt={item.hotel.name}
                  />

                  <div className="cart-hotel-details">
                    <div className="cart-hotel-top">
                      <div>
                        <span className="cart-city">
                          📍 {item.hotel.city}
                        </span>
                        <h2>{item.hotel.name}</h2>
                      </div>

                      <button
                        className="remove-button"
                        onClick={() => removeFromCart(item.hotelId)}
                      >
                        Remove
                      </button>
                    </div>

                    <p className="cart-price">
                      ₹{item.hotel.pricePerNight.toLocaleString('en-IN')}
                      <span> / night</span>
                    </p>

                    <div className="night-control">
                      <label htmlFor={`nights-${item.hotelId}`}>
                        Number of nights
                      </label>

                      <input
                        id={`nights-${item.hotelId}`}
                        type="number"
                        min="1"
                        value={item.nights}
                        onChange={(event) =>
                          updateNights(
                            item.hotelId,
                            Math.max(1, Number(event.target.value) || 1)
                          )
                        }
                      />
                    </div>

                    <div className="item-subtotal">
                      <span>Subtotal</span>
                      <strong>
                        ₹{(
                          item.hotel.pricePerNight * item.nights
                        ).toLocaleString('en-IN')}
                      </strong>
                    </div>
                  </div>
                </>
              ) : (
                <p>Hotel details are unavailable.</p>
              )}
            </article>
          ))}
        </section>

        <aside className="cart-summary">
          <h2>Booking Summary</h2>

          <div className="summary-row">
            <span>Selected hotels</span>
            <span>{cartItems.length}</span>
          </div>

          <div className="summary-row">
            <span>Total nights</span>
            <span>
              {cartItems.reduce((sum, item) => sum + item.nights, 0)}
            </span>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Total Amount</span>
            <strong>₹{total.toLocaleString('en-IN')}</strong>
          </div>

          <p className="summary-note">
            Your final amount is calculated based on the selected hotels
            and number of nights.
          </p>

          <button
            className="primary-button checkout-button"
            disabled={cartHotels.some((item) => !item.hotel)}
            onClick={() => navigate('/checkout/travellers')}
          >
            Proceed to Checkout →
          </button>

          <button
            className="continue-button"
            onClick={() => navigate('/')}
          >
            Continue Exploring
          </button>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
