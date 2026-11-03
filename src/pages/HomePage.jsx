import { useVendors } from "../hooks/useVendors.js";
import VendorCard from "../components/VendorCard.jsx";
import DailySpecial from "../components/DailySpecial.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  // One special per vendor: its first popular, available item (or its first item)
  const specials = vendors
    .filter((v) => v.menu && v.menu.length > 0)
    .map((v) => ({
      vendor: v,
      item: v.menu.find((i) => i.popular && i.available !== false) ?? v.menu[0],
    }));

  return (
    <>
      <section>
        <h2 className="section-title">Today's specials</h2>
        <div className="vendor-grid">
          {specials.map(({ vendor, item }) => (
            <DailySpecial key={vendor.id} vendor={vendor} item={item} />
          ))}
        </div>
      </section>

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
