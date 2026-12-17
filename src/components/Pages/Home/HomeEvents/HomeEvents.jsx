import "./HomeEvents.scss";
import LinkItem from "@/components/UI/LinkItem/LinkItem";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import EventCard from "@/components/Cards/EventCard/EventCard";
import { upcoming } from "@/data/events";

function Events() {
  return (
    <section className="home-events">
      <div className="home-events__header">
        <Eyebrow text="Mark your calendar" rule />

        <div className="home-events__heading">
          <h2 className="home-events__title">Gather with us.</h2>
          <LinkItem text="See all events" linkTarget="/events" />
        </div>
      </div>
      {/* <div className="home-events__top">
        <Eyebrow text="Mark you calender" rule />
        <div>
          <h2 className="home-events__title">Gather with us.</h2>

          <LinkItem text="See all events" linkTarget="/events" />
        </div>
      </div> */}

      <div className="home-events__cards">
        {upcoming.map((event) => {
          return (
            <EventCard
              key={event.id}
              month={event.month}
              day={event.day}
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

export default Events;
