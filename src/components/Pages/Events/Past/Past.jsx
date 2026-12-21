import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import "./Past.scss";
import LinkItem from "@/components/UI/LinkItem/LinkItem";
import { past } from "@/data/events";

function EventItem({ eventDate, name, category, photosLink = "#" }) {
  return (
    <article className="event-item">
      <div className="event-item__meta">
        <Eyebrow text={eventDate} />
        <h3 className="event-item__name">{name}</h3>
      </div>

      <div className="event-item__content">
        <p className="event-item__category">{category}</p>
        <LinkItem text="Photos" linkTarget={photosLink} />
      </div>
    </article>
  );
}
function Past() {
  return (
    <section className="events-past whole-width">
      <h2 className="events-past__title">Past Events</h2>
      <div className="events-past__list">
        {past.map((event) => {
          return (
            <EventItem
              key={event.id}
              name={event.name}
              eventDate={event.eventDate}
              category={event.category}
              photosLink={event.photosLink}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Past;
