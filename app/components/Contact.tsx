import { profile } from "@/lib/data";
import CopyEmail from "./CopyEmail";
import Typing from "./Typing";

/** Contact : grand titre centré, l'adresse et deux actions. */
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-apple container-apple">
      <div data-reveal className="tile px-6 py-16 text-center sm:px-12 sm:py-24">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title" className="headline-xl mt-2">
          <Typing text="Parlons-en." start={150} />
        </h2>
        <p className="title-3 text-2 mx-auto mt-5 max-w-xl font-normal">
          Un projet, une opportunité ou une question ? Écris-moi.
        </p>
        <p className="mt-8 text-[1.25rem] font-semibold tracking-tight break-all">{profile.email}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-apple btn-prominent">
            Envoyer un e-mail
          </a>
          <CopyEmail email={profile.email} />
        </div>
      </div>
    </section>
  );
}
