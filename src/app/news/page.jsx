import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import "./News.scss";
import NewsFeatured from "@/components/Pages/News/NewsFeatured/NewsFeatured";
import MoreStories from "@/components/Pages/News/MoreStories/MoreStories";
import CTABand from "@/components/Shared/CTABand/CTABand";

function News() {
  return <section className="news container">
    <SectionIntro eyebrowText={"Community News"} accent={"খবর"} title={"News."} lede={"Updates, stories, and announcements from our community."}/>
    <NewsFeatured />
    <MoreStories />
    <div className="wide-inset">
        <CTABand />
    </div>
  </section>
}

export default News;
