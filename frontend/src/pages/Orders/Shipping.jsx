import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  saveShippingAddress,
  savePaymentMethod,
} from "../../redux/features/cart/cartSlice";
import ProgressSteps from "../../components/ProgressSteps";

const Shipping = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [paymentMethod, setPaymentMethod] = useState("PayPal");
  const [address, setAddress] = useState(shippingAddress.address || "");
  const [city, setCity] = useState(shippingAddress.city || "");
  const [postalCode, setPostalCode] = useState(
    shippingAddress.postalCode || ""
  );
  const [country, setCountry] = useState(shippingAddress.country || "");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    dispatch(savePaymentMethod(paymentMethod));
    navigate("/placeorder");
  };

  // Payment
  useEffect(() => {
    if (!shippingAddress.address) {
      navigate("/shipping");
    }
  }, [navigate, shippingAddress]);

  // Auto-fill logic
  useEffect(() => {
    const cityName = city.toLowerCase().trim();
    if (cityName.length > 2 && !country) {
      setCountry("India");
    }
    
    if (!postalCode) {
      if (cityName === "mumbai") setPostalCode("400001");
      else if (cityName === "delhi") setPostalCode("110001");
      else if (cityName === "bangalore" || cityName === "bengaluru") setPostalCode("560001");
      else if (cityName === "chennai") setPostalCode("600001");
      else if (cityName.length > 4) setPostalCode("100000"); // mock fallback
    }
  }, [city, country, postalCode]);

  return (
    <div className="space-y-6">
      <ProgressSteps step1 step2 />

      <section className="glass-panel mx-auto max-w-3xl rounded-[2rem] p-6 lg:p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-pink-300">Checkout step 2</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Shipping and payment</h1>

        <form onSubmit={submitHandler} className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">Address</label>
              <input
                type="text"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                placeholder="Enter address"
                value={address}
                required
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">City</label>
              <input
                type="text"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                placeholder="Enter city"
                value={city}
                required
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">Postal code</label>
              <input
                type="text"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                placeholder="Enter postal code"
                value={postalCode}
                required
                onChange={(e) => setPostalCode(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-200">Country</label>
              <input
                type="text"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none"
                placeholder="Enter country"
                value={country}
                required
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <label className="mb-4 block text-sm font-semibold text-zinc-200">Payment method</label>
            
            <div className="flex flex-col gap-3">
              <label className="relative flex cursor-pointer items-center gap-3 rounded-lg border border-white/5 bg-white/5 p-3 hover:bg-white/10">
                <input
                  type="radio"
                  className="h-4 w-4 text-pink-500 focus:ring-pink-500 bg-white/10 border-white/20"
                  name="paymentMethod"
                  value="PayPal"
                  checked={paymentMethod === "PayPal"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="text-sm text-zinc-300">PayPal or Credit Card</span>
              </label>

              <label className="relative flex cursor-pointer items-center gap-3 rounded-lg border border-white/5 bg-white/5 p-3 hover:bg-white/10">
                <input
                  type="radio"
                  className="h-4 w-4 text-pink-500 focus:ring-pink-500 bg-white/10 border-white/20"
                  name="paymentMethod"
                  value="UPI"
                  checked={paymentMethod === "UPI"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="text-sm text-zinc-300">UPI QR (Google Pay, PhonePe, Paytm)</span>
              </label>

              <label className="relative flex cursor-pointer items-center gap-3 rounded-lg border border-white/5 bg-white/5 p-3 hover:bg-white/10">
                <input
                  type="radio"
                  className="h-4 w-4 text-pink-500 focus:ring-pink-500 bg-white/10 border-white/20"
                  name="paymentMethod"
                  value="Stripe"
                  checked={paymentMethod === "Stripe"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="text-sm text-zinc-300">Debit / Credit Card (Stripe)</span>
              </label>
            </div>
          </div>

          <button
            className="w-full rounded-full bg-[linear-gradient(135deg,#ff4d8d,#7c5cff)] py-3 text-sm font-semibold text-white"
            type="submit"
          >
            Continue to order summary
          </button>
        </form>
      </section>
    </div>
  );
};

export default Shipping;
