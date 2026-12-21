import ProgramItem from "@/components/Shared/ProgramItem/ProgramItem";
import "./JoinBenefits.scss";
import { benefits } from "@/data/benefits";
import { involvement } from "@/data/benefits";
import ResourceLink from "@/components/Shared/ResourceLink/ResourceLink";

function JoinBenefits() {
  return (
    <section className="join-benefits">
    <div className="join-benefits__benefits">
      <h2 className="join-benefits__title">What you'll get</h2>
      <div className="join-benefits__list">
        {benefits.map((benefit, index) => {
          return (
            <ProgramItem
              key={benefit.id}
              num={index + 1}
              title={benefit.title}
              desc={benefit.desc}
            />
          );
        })}
      </div>
    </div>

    <div className="join-benefits__involvement">
      <h2 className="join-benefits__title">More ways to get involved</h2>
      <div className="join-benefits__list">
        {involvement.map((involvement, index) => {
          return (
            <ResourceLink
              key={involvement.id}
              label={involvement.label}
              url={involvement.url}
              name={involvement.name}
            />
          );
        })}
      </div>
    </div>
    </section>
  );
}

export default JoinBenefits;
