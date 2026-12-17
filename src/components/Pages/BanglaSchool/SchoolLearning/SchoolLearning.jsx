import { Image } from "lucide-react";
import "./SchoolLearning.scss";

function SchoolLearning() {
  return <section className="school-learning">
    <div className="school-learning__img-placeholder">
      <Image size={"1.75rem"}/>
      <p>Photo • Bangla School class</p>
    </div>
    <div className="school-learning__copy">
      <h2 className="school-learning__title">What children learn.</h2>
      <ul className="school-learning__list">
        <li className="school-learning__item">Reading, forming, and writing Bangla words, sentences, and paragraphs to develop firm foundation</li>
        <li className="school-learning__item">Listening, speaking, reading, and writing skills </li>
        <li className="school-learning__item">Friendships with other Bangladeshi kids, through play</li>
      </ul>
    </div>
  </section>;
}

export default SchoolLearning;
