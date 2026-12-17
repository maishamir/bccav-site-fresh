import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import "./SchoolActivities.scss";
import { activities } from "@/data/activities";
import ProgramItem from "@/components/Shared/ProgramItem/ProgramItem";

function SchoolActivities() {
  return <section className="school-activities whole-width">
    <div className="school-activities__header">
      <Eyebrow text="Beyond the classroom" rule/>
      <h2 className="school-activities__title">Learning out in the world.</h2>
    </div>

    <div className="school-activities__list">
      {activities.map((activity, index) => {
        return <ProgramItem key={activity.id} num={index + 1} title={activity.title} desc={activity.desc} />
      })}
    </div>

  </section>;
}

export default SchoolActivities;
