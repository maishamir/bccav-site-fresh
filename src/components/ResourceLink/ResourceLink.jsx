import "./ResourceLink.scss";
import { ArrowUpRight } from "lucide-react";

function ResourceLink({
  name = "Resource name",
  label = "website.com",
  url = "#",
}) {
  return (
    <a href={url} className="resource-link">
      <div className="resource-link__content">
        <h3 className="resource-link__name">{name}</h3>
        <p className="resource-link__site">{label}</p>
      </div>

      <ArrowUpRight size={"1rem"} className="resource-link__icon" />
    </a>
  );
}

export default ResourceLink;
