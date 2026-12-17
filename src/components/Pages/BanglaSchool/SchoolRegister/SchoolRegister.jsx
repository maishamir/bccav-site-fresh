import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import "./SchoolRegister.scss";
import Button from "@/components/UI/Button/Button";

function SchoolRegister() {
  return (
    <section className="school-register whole-width">
      <div className="school-register__copy">
        <Eyebrow variant="marigold"/>
        <h2 className="school-register__title">Enrol your child.</h2>
        <p className="school-register__lede">Please out the registration form so the school runs smoothly. Parents can also join the school's Facebook group for updates.</p>
      </div>

      <div className="school-register__actions">
        <Button text="Register your child" variant="accent" toURL="#"/>
        <Button text="Parents' Facebook group" variant="inverse"/>
      </div>
    </section>
  )
}

export default SchoolRegister