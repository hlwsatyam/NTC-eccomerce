import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { categoriesData } from "../../static/data";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

const Categories = () => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const scrollByAmount = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({ left: direction * 250, behavior: "smooth" });
  };

  const handleClick = (category) => {
    const encodedCategory = encodeURIComponent(category.title);
    navigate(`/products?category=${encodedCategory}`);
  };

  return (
    <div className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="w-[95%] sm:w-11/12 mx-auto relative">
        {/* Scroll arrows */}
        <button
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll categories left"
          className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-7 h-10 bg-white shadow rounded-sm items-center justify-center text-gray-500 hover:text-orange-500 border border-gray-100"
        >
          <AiOutlineLeft size={16} />
        </button>
        <button
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll categories right"
          className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-7 h-10 bg-white shadow rounded-sm items-center justify-center text-gray-500 hover:text-orange-500 border border-gray-100"
        >
          <AiOutlineRight size={16} />
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto scrollbar-hide gap-1 sm:gap-2 py-3"
          style={{ scrollBehavior: "smooth" }}
        >
          {categoriesData.map((category) => (
            <button
              key={category.id}
              onClick={() => handleClick(category)}
              className="group flex flex-col items-center justify-center px-3 sm:px-5 py-1 min-w-[88px] sm:min-w-[100px] flex-shrink-0 cursor-pointer"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-gray-200 bg-gray-50 group-hover:border-orange-500 group-hover:bg-orange-50 transition-all duration-200 flex items-center justify-center shadow-sm">
                <img
                  src={category.image_Url}
                  alt={category.title}
                  className="w-10 h-10 sm:w-11 sm:h-11 object-contain group-hover:scale-110 transition-transform duration-200"
                />
              </div>
              <span className="mt-2 text-[11px] sm:text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-orange-600 group-hover:font-semibold transition-colors">
                {category.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
