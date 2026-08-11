import { useSelector } from "react-redux";
import ProductCard from "../Products/ProductCard";
import SectionHeader from "./SectionHeader";

const FeaturedProducts = () => {
  const { allProducts } = useSelector((state) => state.products);

  return (
    <section className="w-full bg-white shadow-sm">
      <div className="w-[95%] sm:w-11/12 mx-auto">
        <SectionHeader
          title="Recommended For You"
          subtitle="Handpicked products just for you"
          viewAllLink="/products"
        />
        <div className="px-4 sm:px-6 py-6">
          {allProducts && allProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {allProducts.slice(0, 10).map((i, index) => (
                <ProductCard data={i} key={index} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
              <p className="text-lg font-medium">No products available</p>
              <p className="text-sm mt-1 text-gray-400">
                Our top picks will appear here once added.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
