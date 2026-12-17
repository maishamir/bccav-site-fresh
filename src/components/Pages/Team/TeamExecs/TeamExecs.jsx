import TeamCard from "@/components/Cards/TeamCard/TeamCard";
import "./TeamExecs.scss";
import { team } from "@/data/team";

function TeamExecs() {

  const execs = team.filter(member => member.group === "officer");
  

  return (
    <section className="team-execs">
      <h2 className="team-execs__title">Executive Officers</h2>

      <div className="team-execs__list">
        {execs.map(member => {
          return <TeamCard key={member.id} name={member.name} role={member.role}/>
        })}
      </div>
    </section>
  )
}

export default TeamExecs