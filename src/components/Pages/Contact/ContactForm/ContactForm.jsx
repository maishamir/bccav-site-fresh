import Field from "@/components/UI/Field/Field";
import "./ContactForm.scss";
import Button from "@/components/UI/Button/Button";

function ContactForm() {
  return (
    <form action="" className="contact-form">
      <h2 className="contact-form__title">Send us a message</h2>
      <Field
        placeholder="Your name"
        labelText="Name"
        type="text"
        name={"name"}
      />
      <Field
        placeholder="you@example.com"
        labelText="Email"
        type="email"
        name={"email"}
      />
      <Field
        placeholder="What is this about?"
        labelText="Subject"
        type="text"
        name={"subject"}
      />
      <Field
        placeholder="Write your message..."
        labelText="Message"
        type="text"
        name={"message"}
      />
      <div className="contact-form__button">
        <Button text="Send message" />
      </div>
    </form>
  );
}

export default ContactForm;
