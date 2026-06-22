import Image from "next/image";
import PulseLine from "@/components/PulseLine";
import { Icon } from "@/components/Icons";

export const metadata = {
  title: "Projects | Anay Vaidya",
};

function RepoButton({ href }) {
  return (
    <a className="repo-button" href={href} target="_blank" rel="noopener noreferrer">
      <Icon name="github" />
      <span>View repo</span>
    </a>
  );
}

export default function ProjectsPage() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Projects</h1>
        <p className="page-intro">
          A few things I have built. Research, a model, and the project I have put the most
          engineering into.
        </p>
      </header>

      <div className="projects">
        <article className="project">
          <div className="project-media">
            <Image
              src="/images/projects/tsa-tourism-poster.jpg"
              alt="Research poster: forecasting national park visitation"
              width={900}
              height={640}
              sizes="(max-width: 820px) 100vw, 380px"
            />
          </div>
          <div className="project-body">
            <p className="project-accolade">
              4th in North Carolina and a national placement at the Technology Student
              Association conference
            </p>
            <h2>National Park Visitation Forecasting</h2>
            <p className="project-org">NCTSA</p>
            <p>
              I built a forecasting model that predicts which U.S. national parks are at risk of
              overtourism or undervisitation. It runs on a Random Forest trained across five
              public data sources: NPS, EIA, NOAA, BLS, and Google Trends. Unemployment rate and
              online search interest came out as the strongest predictors of park demand.
            </p>
            <RepoButton href="https://github.com/anayvaidya11/TSA-Tourism-Project" />
          </div>
        </article>

        <article className="project">
          <div className="project-media">
            <Image
              src="/images/projects/photosynthesis-poster.jpg"
              alt="Research poster: photosynthesis in acidic conditions"
              width={900}
              height={640}
              sizes="(max-width: 820px) 100vw, 380px"
            />
          </div>
          <div className="project-body">
            <p className="project-accolade">
              International Honorable Mention at the Genius Olympiad, top 13% of applicants
            </p>
            <h2>Photosynthesis in Acidic Conditions</h2>
            <p className="project-org">Genius Olympiad</p>
            <p>
              This is a model for understanding and addressing ocean acidification. I simulated
              an oxidatively damaged aquatic plant environment, then recovered photosynthetic
              rates by about 25 percent with a multi-compound antioxidant buffer aimed at enzyme
              denaturation and vitamin C deficiency.
            </p>
          </div>
        </article>

        <article className="project">
          <div className="project-media">
            <div className="ghost-card" role="img" aria-label="GhostMedic, a med-tech project">
              <PulseLine className="ghost-pulse" />
              <span className="ghost-label">GhostMedic</span>
            </div>
          </div>
          <div className="project-body">
            <p className="project-accolade">My most complex stack to date</p>
            <h2>GhostMedic</h2>
            <p className="project-org">Med-tech, TypeScript</p>
            <p>
              GhostMedic is a med-tech project and the most technically involved build I have
              taken on. It is written in TypeScript across the stack. I am keeping the details
              short here until it is further along.
            </p>
            <RepoButton href="https://github.com/anayvaidya11/Ghost-Medic" />
          </div>
        </article>
      </div>
    </div>
  );
}
