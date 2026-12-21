import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import "./Join.scss";
import JoinBenefits from "@/components/Pages/Join/JoinBenefits/JoinBenefits";
import JoinForm from "@/components/Pages/Join/JoinForm/JoinForm";

function Join() {
  return (
    <section className="join container">
      <SectionIntro
        eyebrowText={"Become a member"}
        accent={"সদস্য হোন"}
        title={"Join us."}
        lede={
          "Sign up to get event invitations and important community updates by email."
        }
      />
      <div className="join__content">
        <JoinBenefits />
        <JoinForm />
      </div>
    </section>
  );
}

export default Join;
