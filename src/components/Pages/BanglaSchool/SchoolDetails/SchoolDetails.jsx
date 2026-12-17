import { details } from "@/data/details"
import "./SchoolDetails.scss"
import DetailItem from "@/components/Shared/DetailItem/DetailItem"

function SchoolDetails() {
  return (
    <section className="school-details">
      <h2 className="school-details__title">
        The details
      </h2>

      <div className="school-details__list">
        {details.map(detail => {
          return <DetailItem key={detail.id} label={detail.label} desc={detail.desc} bg />
        })}
      </div>
    </section>
  )
}

export default SchoolDetails