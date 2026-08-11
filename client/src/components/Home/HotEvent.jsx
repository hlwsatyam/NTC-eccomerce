import { useSelector } from "react-redux";
import EventCard from "../Misc/EventCard";
import SectionHeader from "./SectionHeader";

const HotEvent = () => {
  const { allEvents } = useSelector((state) => state.events);

  let featuredEvent = null;

  if (allEvents && allEvents.length === 1) {
    featuredEvent = allEvents[0];
  } else if (allEvents && allEvents.length > 1) {
    featuredEvent = [...allEvents].sort((a, b) => b.soldOut - a.soldOut)[0];
  }

  return (
    <section className="w-full bg-white shadow-sm">
      <div className="w-[95%] sm:w-11/12 mx-auto">
        <SectionHeader
          title="Featured Event"
          subtitle={
            featuredEvent
              ? "Discover our top event of the moment!"
              : undefined
          }
          viewAllLink="/events"
        />
        <div className="px-4 sm:px-6 py-6">
          {featuredEvent ? (
            <EventCard data={featuredEvent} />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
              <p className="text-lg font-medium">No events available</p>
              <p className="text-sm mt-1 text-gray-400">
                Stay tuned for upcoming announcements.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotEvent;
