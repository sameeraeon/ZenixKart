import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ShopProductCard from "../components/shared/ShopProductCard";
import { STORE_CATEGORIES } from "../lib/constants";
import { getAllProducts } from "../lib/firestore";

function CategoriesPage() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("For you");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getAllProducts().then(setProducts);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "For you" ||
        (product.category || "").toLowerCase() === selectedCategory.toLowerCase();
      const needle = searchTerm.toLowerCase();
      const matchesSearch =
        !needle ||
        `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(needle);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchTerm]);

  return (
    <div className="space-y-4 pb-28">
      <section className="space-y-4">
        <div className="rounded-[1.75rem] border border-stone-300 bg-amber-50 px-4 py-3 shadow-soft">
          <div className="flex items-center gap-3">
            <Search className="text-stone-500" size={18} />
            <input
              className="w-full bg-transparent text-base outline-none placeholder:text-stone-400"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {STORE_CATEGORIES.map((category) => (
            <button
              key={category}
              className={`whitespace-nowrap rounded-full px-5 py-3 text-base font-semibold transition ${
                selectedCategory === category ? "bg-emerald-700 text-white" : "bg-emerald-50 text-emerald-900"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section>
        {filteredProducts.length ? (
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
            {filteredProducts.map((product) => (
              <ShopProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.5rem] bg-amber-50 p-10 text-center text-stone-500 shadow-soft">
            No products found for this category yet.
          </div>
        )}
      </section>
    </div>
  );
}

export default CategoriesPage;
