import { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "../Products/ProductCard";
import SectionHeader from "./SectionHeader";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

const getTimeToMidnight = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const BestDeals = () => {
  const [data, setData] = useState([]);
  const [timeLeft, setTimeLeft] = useState(getTimeToMidnight());
  const scrollRef = useRef(null);
  const { allProducts } = useSelector((state) => state.products);

  useEffect(() => {
    const allProductsData = allProducts ? [...allProducts] : [];
    const sortedData = allProductsData.sort((a, b) => b.soldOut - a.soldOut);
    setData(sortedData.slice(0, 10));
  }, [allProducts]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeToMidnight());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollByAmount = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({ left: direction * 600, behavior: "smooth" });
  };

  const timeUnits = [
    { label: "Hrs", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    { label: "Sec", value: timeLeft.seconds },
  ];

  return (
    <section className="w-full bg-white shadow-sm">
      <div className="w-[95%] sm:w-11/12 mx-auto">
        {/* Section header with countdown */}
        <SectionHeader
          title="Deals of the Day"
          rightContent={
            <div className="flex items-center gap-3 sm:gap-5">
              <div className="flex items-center gap-1.5">
                {timeUnits.map((unit, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <div className="flex flex-col items-center px-2.5 py-1.5 rounded-sm bg-orange-500 text-white min-w-[44px]">
                      <span className="font-bold text-base sm:text-lg leading-none">
                        {String(unit.value).padStart(2, "0")}
                      </span>
                    </div>
                    {idx < timeUnits.length - 1 && (
                      <span className="text-orange-500 font-bold">:</span>
                    )}
                  </div>
                ))}
              </div>
              <Link
                to="/products"
                className="shrink-0 px-5 py-2 text-sm font-semibold text-white bg-orange-500 hover:bg-[#212121] rounded-sm transition shadow"
              >
                VIEW ALL
              </Link>
            </div>
          }
        />

        {/* Product strip */}
        {data && data.length > 0 ? (
          <div className="relative px-2 sm:px-4 pb-5 pt-2">
            <button
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll deals left"
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-16 bg-white shadow rounded-sm items-center justify-center text-gray-500 hover:text-orange-500 border border-gray-100"
            >
              <AiOutlineLeft size={18} />
            </button>
            <button
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll deals right"
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-16 bg-white shadow rounded-sm items-center justify-center text-gray-500 hover:text-orange-500 border border-gray-100"
            >
              <AiOutlineRight size={18} />
            </button>
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide"
              style={{ scrollBehavior: "smooth" }}
            >
              {data.map((i, index) => (
                <div
                  key={index}
                  className="min-w-[210px] w-[210px] sm:min-w-[230px] sm:w-[230px] flex-shrink-0"
                >
                  <ProductCard data={i} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500">
            <p className="text-lg font-medium">No deals available</p>
            <p className="text-sm mt-1 text-gray-400">
              Check back soon for discounts and offers.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BestDeals;
