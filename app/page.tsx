import Image from "next/image";
import { StartButton } from "@/components/Buttons";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Plus } from "@/components/Icons";
import { Proof } from "@/components/Proof";
import { Studio } from "@/components/Studio";
import { WideRow, WorkGrid } from "@/components/WorkGrid";
import { faqs, promises, site, testimonials } from "@/lib/site";
import { widescreen } from "@/lib/work";

export default function Page() {
  return (
    <Studio>
      <header className="header">
        <div className="wrap">
          <a className="brand" href="#top"><Image className="avatar" src="/profile.webp" alt="" width={48} height={48} priority />{site.name}</a>
          <nav aria-label="Main">
            <a href="#work">Work</a><a href="#results">Results</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
          </nav>
          <StartButton variant="black" />
        </div>
      </header>

      <main>
        <Hero />
        <WorkGrid />

        <section className="wrap results" id="results">
          <div className="head">
            <h2>Millions of <span>views.</span></h2>
            <p>Real numbers from client accounts</p>
          </div>
          <Proof />
          <div className="notes">
            {testimonials.length
              ? testimonials.map((t) => (
                  <figure key={t.name}><blockquote>&ldquo;{t.quote}&rdquo;</blockquote><figcaption><b>{t.name}</b>{t.role}</figcaption></figure>
                ))
              : promises.map((p) => <div key={p.title}><h3>{p.title}</h3><p>{p.body}</p></div>)}
          </div>
          <WideRow items={widescreen} />
        </section>

        <section className="wrap faq" id="faq">
          <h2>FAQs<span>.</span></h2>
          <div>
            {faqs.map((f) => (
              <details key={f.q} name="faq"><summary>{f.q}<Plus /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        <section className="closing" id="contact">
          <Image className="avatar" src="/profile.webp" alt="" width={112} height={112} />
          <h2>Skip the shoot.</h2>
          <p>Tell us the idea and we&rsquo;ll make the video.</p>
          <StartButton variant="white" />
          <Contact />
        </section>
      </main>
      <footer className="footer"><div className="wrap"><span>&copy; {new Date().getFullYear()} {site.name}</span><a href="#top">Back to top</a></div></footer>
    </Studio>
  );
}
