import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "../components/PageIntro";
import { awards, type Award } from "../data";

export const metadata: Metadata = { title: "Awards" };

function CertificateFigure({ title, certificate }: { title: string; certificate: NonNullable<Award["certificate"]> }) {
  const { image, pdf, width = 1240, height = 1753 } = certificate;
  const landscape = width > height;
  return (
    <figure className={landscape ? "award-certificate award-certificate-landscape" : "award-certificate"}>
      <a href={image} target="_blank" rel="noreferrer" aria-label={`View ${title} certificate`}>
        <Image src={image} alt={`${title} certificate`} width={width} height={height} sizes={landscape ? "170px" : "120px"} />
      </a>
      {pdf && (
        <figcaption className="paper-links">
          <a href={pdf} download>
            Certificate PDF ↓
          </a>
        </figcaption>
      )}
    </figure>
  );
}

export default function AwardsPage() {
  return (
    <>
      <PageIntro
        eyebrow="AWARDS"
        title="Recognition along the way."
        description="Paper awards, competition prizes, and honors received by RCI Lab and its principal investigator."
      />
      <section className="section">
        <div className="shell news-page-list">
          {awards.map((award, index) => (
            <article key={`${award.year}-${award.title}-${index}`}>
              <span className="news-sequence">{String(index + 1).padStart(2, "0")}</span>
              <time>{award.year}</time>
              <span className="news-tag tag-award">Award</span>
              <div>
                <h2>{award.title}</h2>
                <p>{award.detail ? `${award.org} · ${award.detail}` : award.org}</p>
                {award.recipients && <p className="award-recipients">{award.recipients}</p>}
                {award.work && <p className="award-work">“{award.work}”</p>}
                {award.certificate && <CertificateFigure title={award.title} certificate={award.certificate} />}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
