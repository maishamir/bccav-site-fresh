import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import "./Past.scss";
import LinkItem from "@/components/UI/LinkItem/LinkItem";
import { past } from "@/data/events";

function EventItem({ eventDate, name, category, photosLink = "#" }) {
  return (
    <article className="past-event">
      <Eyebrow text={eventDate} />
      <h3 className="past-event__name">{name}</h3>
      <p className="past-event__category">{category}</p>
      <LinkItem text="Photos" linkTarget={photosLink} />
    </article>
  );
}
function Past() {
  return (
    <section className="events-past">
      <h2 className="events-past__title">Past Events</h2>
      <div className="events-past__list">
        {past.map(event => {
            return <EventItem key={event.id} eventDate={event.eventDate} category={event.category} photosLink={event.photosLink}/>
        })}
      </div>
    </section>
  );
}

export default Past;
