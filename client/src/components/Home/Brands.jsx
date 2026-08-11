import { useRef } from "react";
import { brandingData, sponsoredBrands } from "../../static/data";
import SectionHeader from "./SectionHeader";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

const Brands = () => {
  const scrollRef = useRef(null);

  const scrollByAmount = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({ left: direction * 600, behavior: "smooth" });
  };

  return (
    <section className="w-full">
      {/* Top Brands */}
      <div className="w-full bg-white shadow-sm">
        <div className="w-[95%] sm:w-11/12 mx-auto">
          <SectionHeader
            title="Top Brands"
            subtitle="Trusted brands, handpicked for you"
            viewAllLink="/products"
          />
          <div className="relative px-2 sm:px-4 py-6">
            <button
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll brands left"
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-16 bg-white shadow rounded-sm items-center justify-center text-gray-500 hover:text-orange-500 border border-gray-100"
            >
              <AiOutlineLeft size={18} />
            </button>
            <button
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll brands right"
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-16 bg-white shadow rounded-sm items-center justify-center text-gray-500 hover:text-orange-500 border border-gray-100"
            >
              <AiOutlineRight size={18} />
            </button>
            <div
              ref={scrollRef}
              className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide"
              style={{ scrollBehavior: "smooth" }}
            >
              {sponsoredBrands.map((brand, idx) => (
                <div
                  key={idx}
                  className="min-w-[150px] w-[150px] sm:min-w-[170px] sm:w-[170px] h-24 sm:h-28 flex-shrink-0 bg-gray-50 hover:bg-orange-50 border border-gray-100 rounded-sm flex items-center justify-center p-3 cursor-pointer transition group"
                >
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    className="max-h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="w-full bg-white shadow-sm mt-4">
        <div className="w-[95%] sm:w-11/12 mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 px-4 sm:px-6 py-5">
            {brandingData?.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 sm:gap-4 p-2 sm:p-3 rounded-sm hover:bg-gray-50 transition cursor-pointer"
              >
                <div className="flex-shrink-0 w-10 h-10 sm:w-14 sm:h-14 bg-gray-50 border border-gray-100 rounded-sm flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-gray-800 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">
                    {item.Description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
