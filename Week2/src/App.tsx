import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import { CartProvider, useCart } from "./context/CartContext";
import { travellerSchema } from "./schema/travellerSchema";
import Navbar from "./components/Navbar";

import HotelList from "./pages/HotelList";
import HotelDetails from "./pages/HotelDetails";
import Cart from "./pages/Cart";
import Travellers from "./pages/Travellers";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";
import NotFound from "./pages/NotFound";

// Protect checkout when the cart is empty
function ProtectedCheckout() {
  const { cartItems } = useCart();

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return <Outlet />;
}

// Check whether valid traveller details have been saved
function hasValidTravellerDetails(): boolean {
  const savedDetails = localStorage.getItem("travellerDetails");

  if (!savedDetails) {
    return false;
  }

  try {
    const parsedDetails: unknown = JSON.parse(savedDetails);
    return travellerSchema.safeParse(parsedDetails).success;
  } catch {
    return false;
  }
}

// Protect the payment page
function ProtectedPayment() {
  if (!hasValidTravellerDetails()) {
    return <Navigate to="/checkout/travellers" replace />;
  }

  return <Payment />;
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<HotelList />} />
          <Route path="/hotels/:id" element={<HotelDetails />} />
          <Route path="/cart" element={<Cart />} />

          {/* Nested checkout routes */}
          <Route path="/checkout" element={<ProtectedCheckout />}>
            <Route path="travellers" element={<Travellers />} />
            <Route path="payment" element={<ProtectedPayment />} />
          </Route>

          <Route path="/confirmation" element={<Confirmation />} />

          {/* 404 route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
