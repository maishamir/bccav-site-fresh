import ResourceLink from "@/components/Shared/ResourceLink/ResourceLink";
import "./ResourcesList.scss";
import { resources } from "@/data/resources";

function ResourceCard({ category, links }) {
  return (
    <article className="resource-card">
      <h3 className="resource-card__category">{category}</h3>
      <div className="resource-card__list">
        {links.map((link) => {
          return (
            <ResourceLink
              key={link.id}
              name={link.name}
              label={link.label}
              url={link.url}
            />
          );
        })}
      </div>
    </article>
  );
}

function ResourcesList() {
  return (
    <section className="resources-list">
      <div className="resources-list__items">
        {resources.map((resource) => {
          return (
            <ResourceCard
              key={resource.id}
              category={resource.category}
              links={resource.links}
            />
          );
        })}
      </div>

      <p className="resources-list__note">
        Know a resource we should add? Let us know through the contact page.
      </p>
    </section>
  );
}

export default ResourcesList;
