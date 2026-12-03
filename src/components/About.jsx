import SectionHeader from "./SectionHeader";
import RequestFlow from "./RequestFlow";
import Reveal from "./Reveal";
import { stats } from "../data/contacts";

function About() {
  return (
    <section id="about" className="section-alt relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(85,132,255,0.10),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
          <SectionHeader
            index="01"
            label="About"
            title="Informatics student, mostly backend."
            description="I care about how a request travels: from the client, through the gateway, down to the query that answers it."
            className="lg:sticky lg:top-28 lg:self-start"
          />

          <Reveal>
            <div className="max-w-2xl space-y-5 text-[15px] leading-relaxed text-mute sm:text-base">
              <p>
                Most of my work so far is coursework: schemas, APIs, and the queries behind them.
                On a five-person team I built part of the Laravel backend for a smart city
                platform, which runs as five Docker containers plus Kubernetes manifests.
              </p>
              <p>
                Outside that, I've built a Kotlin/Android finance app, front ends with React, and
                a comparison of SVM, Decision Tree, and Random Forest on the same dataset.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-3 divide-x divide-edge/70 border-y border-edge/70">
              {stats.map((stat) => (
                <div key={stat.label} className="px-2 py-5 first:pl-0 last:pr-0 sm:px-5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-semibold text-ink sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:text-[11px]">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <RequestFlow />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
