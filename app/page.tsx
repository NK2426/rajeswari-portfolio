import NeuralBackground from "@/components/NeuralBackground";
import {
  ScrollProgress, CursorGlow, SplitText, Reveal, TiltCard, Magnetic, Counter, GrowBar, ColumnBar, Marquee,
} from "@/components/Motion";
import { Nav, Typed, Timeline, AskRaji, BackToTop, Rich } from "@/components/Interactive";
import {
  KPIS, FUND, BRING, GANTT, JOBS, CASES, BVSA, CADENCE, PLAN, SKILLS, GROWING, EDUCATION, CONTACT, MARQUEE,
} from "@/lib/content";

function Head({ eyebrow, title, grad, sub }: { eyebrow: string; title: string; grad?: string; sub?: string }) {
  return (
    <div className="head">
      <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
      <SplitText segments={[{ text: title }, ...(grad ? [{ text: grad, gradient: true }] : [])]} />
      {sub && <Reveal delay={0.15}><p>{sub}</p></Reveal>}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <NeuralBackground />
      <CursorGlow />
      <ScrollProgress />
      <Nav />

      <main id="top">
        {/* HERO */}
        <section className="hero wrap">
          <Reveal variant="blur"><div className="chip"><span className="dot" />Open to Associate Lead · Sustainability · Bengaluru</div></Reveal>
          <SplitText as="h1" onMount delay={0.2} segments={[{ text: "Turning complex data into" }, { text: "clear decisions.", gradient: true }]} />
          <Typed />
          <Reveal delay={0.7}><p className="lede">I&apos;m Rajeswari Govindhan. I spent 20 years in accounting, budgeting, HR analytics and compensation. I bring structure, clean data and clear reporting so that leaders can make decisions with confidence.</p></Reveal>
          <Reveal delay={0.9}>
            <div className="btns">
              <Magnetic className="btn primary" href="#cases">View case studies →</Magnetic>
              <Magnetic className="btn ghost" href="#contact">Get in touch</Magnetic>
            </div>
          </Reveal>
          <div className="scroll-cue" aria-hidden="true"><i /></div>
        </section>

        {/* KPI NODES */}
        <section className="kpis wrap" id="impact">
          {KPIS.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.1} variant="scale">
              <TiltCard className="kpi">
                <div className="k">{k.label}</div>
                <div className="v">{"count" in k && k.count !== undefined ? <Counter target={k.count} suffix={k.suffix} /> : k.text}</div>
                <div className="d">{k.tag}</div>
                <div className="bar"><GrowBar width={k.w} delay={0.2 + i * 0.1} /></div>
              </TiltCard>
            </Reveal>
          ))}
        </section>

        <Marquee items={MARQUEE} />

        {/* WHAT I BRING */}
        <section className="block wrap" id="bring">
          <Head eyebrow="01 · What I bring" title="Built for the work of a" grad="Sustainability PMO" sub="Six things a Sustainability leadership team needs every month, and where I've done each one before." />
          <div className="cards">
            {BRING.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.1} variant="rotate">
                <TiltCard className="card"><div className="ic">{b.ic}</div><h3>{b.title}</h3><p>{b.body}</p></TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="block wrap" id="experience">
          <Head eyebrow="02 · Experience" title="From the ledger to the" grad="leadership report" />
          <Reveal variant="blur">
            <div className="panel gantt">
              <h4>Career timeline</h4>
              {GANTT.map((g, i) => (
                <div className="grow" key={g.label}><span>{g.label}</span>
                  <div className="track"><GrowBar left={g.l} width={g.w} className={g.cls} delay={i * 0.15}>{g.text}</GrowBar></div>
                </div>
              ))}
              <div className="yrs"><span>2005</span><span>2010</span><span>2015</span><span>2020</span><span>2025</span></div>
            </div>
          </Reveal>
          <Timeline>
            {JOBS.map((j) => (
              <Reveal key={j.when} variant="left">
                <article className="job">
                  <span className="node" />
                  <div className="when">{j.when}</div>
                  <h3>{j.title} <small>{j.org}</small></h3>
                  <ul>{j.points.map((p, k) => <li key={k}><Rich text={p} /></li>)}</ul>
                </article>
              </Reveal>
            ))}
          </Timeline>
        </section>

        {/* CASE STUDIES */}
        <section className="block wrap" id="cases">
          <Head eyebrow="03 · Case studies" title="Problem → approach →" grad="result" sub="Three examples of the kind of work the Sustainability team needs." />
          <div className="cases">
            {CASES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.12}>
                <TiltCard className="case" max={5}>
                  <span className="tag">{c.tag}</span>
                  <h3>{c.title}</h3>
                  <dl>
                    <dt>Problem</dt><dd>{c.problem}</dd>
                    <dt>Approach</dt><dd>{c.approach}</dd>
                    <dt>Result</dt><dd>{c.result} <em>{c.todo}</em></dd>
                  </dl>
                  {c.chart && (
                    <>
                      <div className="bvsa" role="img" aria-label="Illustrative budget versus actual chart">
                        {BVSA.map(([b, a], k) => (
                          <div key={k}>
                            <ColumnBar h={b} delay={k * 0.08} />
                            <ColumnBar h={a} delay={k * 0.08 + 0.05} actual />
                          </div>
                        ))}
                      </div>
                      <div className="legend"><span><b style={{ background: "rgba(45,212,191,.3)" }} />Budget</span><span><b style={{ background: "var(--accent)" }} />Actual</span><span className="note">illustrative</span></div>
                    </>
                  )}
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* GOVERNANCE */}
        <section className="block wrap" id="governance">
          <Head eyebrow="04 · How I work" title="A governance rhythm that" grad="keeps work moving" sub="The cadence I'd set up in the first 90 days, based on how I've run audits, reward cycles and budgets." />
          <div className="gov">
            <Reveal variant="left">
              <TiltCard max={4}>
                <h4>Decision log · cadence</h4>
                <table><tbody>
                  {CADENCE.map(c => <tr key={c.item}><td>{c.item}</td><td><span className={`pill ${c.kind}`}>{c.when}</span></td></tr>)}
                </tbody></table>
              </TiltCard>
            </Reveal>
            <Reveal variant="right">
              <TiltCard max={4}>
                <h4>Fund utilisation · illustrative</h4>
                {FUND.map((f, i) => (
                  <div className="frow" key={f.label}><span>{f.label}</span>
                    <div className="track"><GrowBar width={f.w} className={f.cls} delay={i * 0.15}>{f.value}</GrowBar></div>
                  </div>
                ))}
                <p className="note">A monthly view I&apos;d give Programme Managers and leaders.</p>
              </TiltCard>
            </Reveal>
          </div>
          <div className="steps">
            {PLAN.map((p, i) => (
              <Reveal key={p.when} delay={i * 0.12} variant="scale">
                <TiltCard className="step"><b>{p.when}</b><p>{p.body}</p></TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ASK RAJI */}
        <section className="block wrap" id="ask">
          <Head eyebrow="05 · Ask Raji" title="Questions a hiring" grad="manager might ask" sub="Pick a question to see how I'd answer it." />
          <Reveal variant="blur"><AskRaji /></Reveal>
        </section>

        {/* SKILLS */}
        <section className="block wrap" id="skills">
          <Head eyebrow="06 · Skills and tools" title="Toolkit" />
          <div className="skills">
            {SKILLS.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 0.1}>
                <TiltCard max={4}><h4>{s.title}</h4><div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></TiltCard>
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <TiltCard max={4}><h4>Growing into</h4><div className="tags soft">{GROWING.map(t => <span key={t}>{t}</span>)}</div><p className="note">I&apos;m keen to build hands-on experience with these in the role.</p></TiltCard>
            </Reveal>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="block wrap" id="education">
          <Head eyebrow="07 · Education" title="Qualifications" />
          <div className="edu">
            {EDUCATION.map(([t, s], i) => (
              <Reveal key={t} delay={(i % 3) * 0.08} variant="scale">
                <TiltCard max={5}><b>{t}</b><span>{s}</span></TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="block wrap contact" id="contact">
          <Reveal variant="scale">
            <TiltCard max={3}>
              <SplitText segments={[{ text: "Let's make sustainability work" }, { text: "visible.", gradient: true }]} />
              <p>I&apos;m open to Associate Lead roles in Sustainability, PMO and FP&amp;A in Bengaluru.</p>
              <div className="btns">
                <Magnetic className="btn primary" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</Magnetic>
                <Magnetic className="btn ghost" href={CONTACT.linkedin} external>LinkedIn ↗</Magnetic>
              </div>
            </TiltCard>
          </Reveal>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Rajeswari Govindhan</footer>
      <BackToTop />
    </>
  );
}
