import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import "./DetailItem.scss";

function DetailItem({ text, desc, bg }) {
  return (
    <div className={`detail-item ${bg ? "detail-item--bg" : ""}`}>
      <Eyebrow text={text} />
      <p className="detail-item__desc">{desc}</p>
    </div>
  );
}

export default DetailItem;
