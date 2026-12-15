import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import ProgramItem from "@/components/Shared/ProgramItem/ProgramItem";
import { programs } from "@/data/programs";
import "./HomePrograms.scss";

function HomePrograms() {
  return (
    <section className="home-programs">
      <div className="home-programs__copy">
        <Eyebrow rule text="All year long" />

        <h2 className="home-programs__title">Ways we come alive.</h2>
        <p className="home-programs__body">
          Programs that make room for celebration, learning, and lasting
          friendships.
        </p>
      </div>

      <div className="home-programs__list">
        {programs.map((program) => {
          return (
            <ProgramItem
              key={program.id}
              num={program.id}
              desc={program.desc}
            />
          );
        })}
      </div>
    </section>
  );
}

export default HomePrograms;
