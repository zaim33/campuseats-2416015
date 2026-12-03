import { useEffect, useState } from "react";
import { useVendors } from "../hooks/useVendors.js";
import { subscribeToDailySpecials } from "../services/vendors.js";
import VendorCard from "../components/VendorCard.jsx";
import DailySpecial from "../components/DailySpecial.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();
  const [specialItems, setSpecialItems] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToDailySpecials(setSpecialItems, (err) => {
      console.error("Failed to load daily specials:", err);
    });
    return unsubscribe;
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const specials = specialItems
    .map((item) => ({
      item,
      vendor: vendors.find((v) => v.id === item.vendorId),
    }))
    .filter(({ vendor }) => Boolean(vendor));

  return (
    <>
      {specials.length > 0 && (
        <section>
          <h2 className="section-title">Today's specials</h2>
          <div className="vendor-grid">
            {specials.map(({ vendor, item }) => (
              <DailySpecial key={item.id} vendor={vendor} item={item} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="section-title">Choose a vendor</h2>
        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
