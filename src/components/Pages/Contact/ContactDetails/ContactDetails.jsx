import DetailItem from "@/components/Shared/DetailItem/DetailItem";
import "./ContactDetails.scss";
import { contactDetails } from "@/data/details";



function ContactDetails() {

  return (
    <section className="contact-details">
      {contactDetails.map(detail => {
        return <DetailItem key={detail.id} label={detail.label} desc={detail.desc}/>
      })}
    </section>
  )
}

export default ContactDetails