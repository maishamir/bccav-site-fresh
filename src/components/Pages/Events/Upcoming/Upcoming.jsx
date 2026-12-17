import Chip from "@/components/UI/Chip/Chip";
import "./Upcoming.scss";
import { upcoming } from "@/data/events";
import EventCard from "@/components/Cards/EventCard/EventCard";

function Upcoming() {
  const filters = [
    { id: 1, title: "All events" },
    { id: 2, title: "Festivals" },
    { id: 3, title: "Community" },
    { id: 4, title: "Education" },
    { id: 5, title: "Youth" },
  ];

  return (
    <section className="events-upcoming">
      <div className="events-upcoming__header">
        <h2 className="events-upcoming__title">Upcoming</h2>
        <div className="events-upcoming__filters">
          {filters.map((filter) => {
            return <Chip key={filter.id} text={filter.title} />;
          })}
        </div>
      </div>

      <div className="events-upcoming__list">
        {upcoming.map((event) => {
          return (
            <EventCard
              key={event.id}
              day={event.day}
              month={event.month}
              title={event.title}
              desc={event.desc}
              inverse={event.inverse}
              category={event.category}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Upcoming;
