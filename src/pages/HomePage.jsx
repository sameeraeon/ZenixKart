import { Circle, Search, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ShopProductCard from "../components/shared/ShopProductCard";
import { useFeaturedProducts } from "../hooks/useFeaturedProducts";
import { STORE_CATEGORIES } from "../lib/constants";

const promoCards = [
  {
    title: "70% OFF",
    subtitle: "LIMITED TIME OFFER!",
  },
  {
    title: "Fresh Picks",
    subtitle: "Trending products this week",
  },
];

const fallbackProducts = [
  {
    id: "fallback-1",
    name: "Designer Sunglasses",
    category: "Fashion",
    price: 189,
    images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80"],
  },
  {
    id: "fallback-2",
    name: "Minimalist Backpack",
    category: "Fashion",
    price: 129,
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80"],
  },
];

function HomePage() {
  const { products, loading } = useFeaturedProducts();
  const featuredItems = products.length ? products : fallbackProducts;
  const [activePromo, setActivePromo] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [timeLeft, setTimeLeft] = useState(() => {
    const target = Date.now() + 12 * 60 * 60 * 1000;
    return Math.max(target - Date.now(), 0);
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePromo((current) => (current + 1) % promoCards.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const target = Date.now() + 12 * 60 * 60 * 1000;
    const timer = window.setInterval(() => {
      setTimeLeft(Math.max(target - Date.now(), 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    const needle = search.toLowerCase().trim();
    return featuredItems.filter((product) => {
      const matchesSearch =
        !needle || `${product.name} ${product.category}`.toLowerCase().includes(needle);
      const matchesCategory =
        selectedCategory === "All" ||
        (product.category || "").toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [featuredItems, search, selectedCategory]);

  const activeCard = promoCards[activePromo];
  const hours = String(Math.floor(timeLeft / (1000 * 60 * 60))).padStart(2, "0");
  const minutes = String(Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
  const seconds = String(Math.floor((timeLeft % (1000 * 60)) / 1000)).padStart(2, "0");

  return (
    <div className="space-y-4 pb-28">
      <section className="space-y-4">
        <div className="rounded-[1.75rem] border border-stone-400 bg-amber-50 px-4 py-3 shadow-soft">
          <div className="flex items-center gap-3">
            <Search size={20} className="text-stone-600" />
            <input
              className="w-full bg-transparent text-base outline-none placeholder:text-stone-500"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="rounded-[2rem] bg-[linear-gradient(180deg,#ff4f5a_0%,#d60000_100%)] px-5 py-5 text-white shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="inline-flex rounded-full bg-white px-3 py-2 text-xs font-bold text-red-500">LIVE SALE</span>
              <h1 className="mt-5 font-display text-[2.7rem] font-extrabold leading-none">{activeCard.title}</h1>
              <p className="mt-2 text-base font-semibold">{activeCard.subtitle}</p>
            </div>
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-yellow-300 text-center text-2xl font-extrabold text-red-600">
              Grab
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2">
          {promoCards.map((_, index) => (
            <Circle
              key={index}
              size={10}
              className={index === activePromo ? "fill-emerald-700 text-emerald-700" : "fill-amber-100 text-amber-100"}
            />
          ))}
        </div>

        <div className="rounded-[1.7rem] bg-[linear-gradient(90deg,#ff5958_0%,#ff9f1a_100%)] px-5 py-5 text-white shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Zap size={24} />
              <div>
                <p className="text-sm uppercase tracking-[0.18em]">Flash Sale</p>
                <p className="text-xs text-white/80">Ends in</p>
              </div>
            </div>
            <div className="flex gap-2 text-red-500">
              {[hours, minutes, seconds].map((value) => (
                <div key={value} className="rounded-[1rem] bg-white px-4 py-3 text-xl font-bold shadow-sm">
                  {value}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-extrabold text-stone-950">Categories</h2>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {["All", ...STORE_CATEGORIES.filter((item) => !["For you", "For You"].includes(item))].map((category) => (
              <button
                key={category}
                className={`whitespace-nowrap rounded-full px-5 py-3 text-base font-semibold ${
                  selectedCategory.toLowerCase() === category.toLowerCase()
                    ? "bg-emerald-700 text-white"
                    : "bg-emerald-50 text-emerald-900"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-extrabold text-stone-950">All Products</h2>
        {loading ? (
          <div className="rounded-[1.5rem] bg-amber-50 p-8 text-center text-stone-500 shadow-soft">Loading products...</div>
        ) : (
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
            {filteredProducts.map((product) => (
              <ShopProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
