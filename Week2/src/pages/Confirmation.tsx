
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Confirmation.css';

function Confirmation() {
  const navigate = useNavigate();
  const { clearCart } = useCart();

  function handleHome() {
    clearCart();
    localStorage.removeItem('travellerDetails');
    navigate('/');
  }

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>

        <h1>Booking Confirmed!</h1>

        <p>
          Your booking has been successfully completed.
        </p>

        <div className="confirmation-status">
          <p>Booking Status: Confirmed</p>
          <p>Payment: Demo Payment</p>
        </div>

        <p className="thank-you-message">
          Thank you for booking with us. Have a wonderful trip!
        </p>

        <button
          className="confirmation-home-button"
          onClick={handleHome}
        >
          Back to Home →
        </button>
      </div>
    </div>
  );
}

export default Confirmation;
