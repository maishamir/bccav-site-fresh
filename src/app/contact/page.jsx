import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import "./Contact.scss";
import ContactDetails from "@/components/Pages/Contact/ContactDetails/ContactDetails";
import ContactForm from "@/components/Pages/Contact/ContactForm/ContactForm";
import CTABand from "@/components/Shared/CTABand/CTABand";

function Contact() {
  return (
    <section className="contact container">
      <SectionIntro
        eyebrowText="Get in touch"
        accent={"যোগাযোগ করুন"}
        title={"Contact."}
        lede={
          "Questions, ideas,  or want to volunteer? We'd love to hear from you."
        }
      />

      <div className="contact__content">
        <ContactDetails />
        <ContactForm />
      </div>
      <div className="wide-inset">
        <CTABand />
      </div>
    </section>
  );
}

export default Contact;
