import Image from "next/image";
import Collage from "@/components/Collage";
import { emails } from "@/components/socials";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Image
            src="/images/headshot/anay-headshot.jpg"
            alt="Anay Vaidya in a blue quarter zip at a restaurant"
            width={520}
            height={650}
            priority
            sizes="(max-width: 800px) 80vw, 420px"
          />
        </div>
        <div className="hero-text">
          <p className="eyebrow">Anay Vaidya</p>
          <h1>
            Class of 2026, incoming Electrical and Computer Engineering student at Duke.
          </h1>
          <p className="lead">
            Right now I work at <a href="https://biio.ai">Biio</a>. I care about physical AI
            and deep-tech autonomy, and about using it to build more accessible healthcare
            around the world.
          </p>
        </div>
      </section>

      <section className="about" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <div className="prose">
          <p>
            Most of my work sits between hardware and software. I am drawn to physical AI and
            deep-tech autonomy, and to pointing it at one problem in particular: healthcare
            that more people can actually reach, wherever they live.
          </p>
          <p>
            When I step away from it, I lift, hike, invest in ETFs, and play guitar.
          </p>
        </div>
      </section>

      <section className="collage-section" aria-labelledby="life-heading">
        <h2 id="life-heading" className="section-quiet">A bit of life outside of work</h2>
        <Collage />
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <ul className="contact-list">
          {emails.map((email) => (
            <li key={email.address}>
              <a href={`mailto:${email.address}`}>{email.address}</a>
              <span>{email.label}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
