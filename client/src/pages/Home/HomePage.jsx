import { useEffect } from "react";
import { useSelector } from "react-redux";
import {
  Hero,
  Header,
  HotEvent,
  Footer,
  BestDeals,
  Brands,
  Categories,
  FeaturedProducts,
  Loader,
} from "../../components";

const HomePage = () => {
  const { isLoading: productsLoading } = useSelector((state) => state.products);
  const { isLoading: eventsLoading } = useSelector((state) => state.events);

  const isPageLoading = productsLoading || eventsLoading;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      {/* Flipkart-style: category strip right below header */}
      <Categories />
      <div className="bg-[#f1f3f6]">
        <Hero />
        {isPageLoading ? (
          <div className="w-full min-h-[40vh] flex items-center justify-center">
            <Loader />
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5 py-4 sm:py-5">
            <BestDeals />
            <HotEvent />
            <FeaturedProducts />
          </div>
        )}
        <div className="pt-4 sm:pt-5 pb-4 sm:pb-5">
          <Brands />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default HomePage;
