import NewsCard from "@/components/Cards/NewsCard/NewsCard";
import "./MoreStories.scss";
import { news } from "@/data/news";

function MoreStories() {
  return (
    <section className="more-stories whole-width">
      <h2 className="more-stories__title">More Stories</h2>
      <div className="more-stories__list">
        {news.map((news) => {
          return (
            <NewsCard
              key={news.id}
              title={news.title}
              newsDate={news.newsDate}
              newsURL={news.newsURL}
            />
          );
        })}
      </div>
    </section>
  );
}

export default MoreStories;
