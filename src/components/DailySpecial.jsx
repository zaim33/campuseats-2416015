import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useCart } from "../hooks/useCart.js";

function getSecondsLeft(endsAt) {
  const targetMs = endsAt?.toMillis ? endsAt.toMillis() : 0;
  return Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
}

function DailySpecial({ vendor, item }) {
  const { addToCart } = useCart();
  const [secondsLeft, setSecondsLeft] = useState(() =>
    getSecondsLeft(item?.specialEndsAt),
  );

  useEffect(() => {
    setSecondsLeft(getSecondsLeft(item?.specialEndsAt));
    const id = setInterval(() => {
      setSecondsLeft(getSecondsLeft(item?.specialEndsAt));
    }, 1000);

    return () => clearInterval(id);
  }, [item?.specialEndsAt]);

  if (!vendor || !item) return null;

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");
  const originalPrice = Number(item.price);
  const discountedPrice = originalPrice * 0.8; // 20% off
  const ended = secondsLeft === 0;

  return (
    <section className="card special">
      <h2 className="section-title">Daily special</h2>
      <p className="cart-name">{item.name}</p>
      <p className="muted">
        <s>RM {originalPrice.toFixed(2)}</s>{" "}
        <strong>RM {discountedPrice.toFixed(2)}</strong> (20% off)
      </p>
      <p className="muted">
        From <Link to={`/vendor/${vendor.id}`}>{vendor.name}</Link>
      </p>

      {ended ? (
        <p className="muted">Special ended</p>
      ) : (
        <p className="muted">
          Ends in {formattedHours}:{formattedMinutes}:{formattedSeconds}
        </p>
      )}
      <button
        className="btn"
        disabled={ended || !item.available}
        onClick={() =>
          addToCart({
            ...item,
            vendorId: vendor.id,
            vendorName: vendor.name,
          })
        }
      >
        {ended ? "Special ended" : "Add to cart"}
      </button>
    </section>
  );
}

export default DailySpecial;
