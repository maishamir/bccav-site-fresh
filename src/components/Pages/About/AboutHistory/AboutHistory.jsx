import Eyebrow from "@/components/UI/Eyebrow/Eyebrow"
import "./AboutHistory.scss"
import { history } from "@/data/history"

function HistoryItem ({title, desc}) {
  return <div className="history-item">
    <h3 className="history-item__title">{title}</h3>
    <p className="history-item__desc">{desc}</p>
  </div>
}

function AboutHistory() {
  return (
    <section className="about-history">
      <div className="about-history__intro">
        <Eyebrow text="Who we are" rule />
        <h2 className="about-history__title">Milestones.</h2>
      </div>

      <div className="about-history__items">
        {history.map(milestone => {
          return <HistoryItem key={milestone.id} title={milestone.title} desc={milestone.desc}/>
        })}
      </div>
    </section>
  )
}

export default AboutHistory