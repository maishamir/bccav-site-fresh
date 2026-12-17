import Field from "@/components/UI/Field/Field";
import "./JoinForm.scss";
import Button from "@/components/UI/Button/Button";

function JoinForm() {
  return (
    <form action="" className="join-form">
      <h2 className="join-form__title">Sign up</h2>
      <Field
        placeholder="Your name"
        labelText="Full name"
        type="tel"
        name="fullName"
      />
      <Field
        placeholder="you@example.com"
        labelText="Email"
        type="email"
        name="email"
      />
      <Field
        placeholder="250 000 0000"
        labelText="Phone (optional)"
        name="tel"
        type="tel"
        autocomplete="tel"
      />
      <Field
        placeholder="Volunteering, Bangla School, events…"
        labelText="How would you like to be involved? (optional)"
      />

      <label className="join-form__subscribe" htmlFor="subscribe">
        <input type="checkbox" name="subscribe" id="subscribe" className="subscribe__input"/>I agree to
        receive emails from BCCAV. I can unsubscribe at any time.
      </label>

      <div className="join-form__submit">
        <Button text="Sign up" variant="accent" />
      </div>
    </form>
  );
}

export default JoinForm;
