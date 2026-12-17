import TeamCard from "@/components/Cards/TeamCard/TeamCard";
import "./TeamLeads.scss";
import { team } from "@/data/team";


function TeamLeads() {
  const leads = team.filter(member => member.group === "lead");
  console.log(leads);
  
  return (
    <section className="team-leads whole-width">
      <h2 className="team-leads__title">Portfolio Leads</h2>

      <div className="team-leads__list">
        {leads.map(member => {
          return <TeamCard key={member.id} name={member.name} role={member.role}/>
        })}
      </div>
    </section>
  )
}

export default TeamLeads