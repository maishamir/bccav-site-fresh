import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import "./DetailItem.scss";

function DetailItem({ label, desc, bg }) {
  return (
    <div className={`detail-item ${bg ? "detail-item--bg" : ""}`}>
      <Eyebrow text={label} />
      <p className="detail-item__desc">{desc}</p>
    </div>
  );
}

export default DetailItem;
