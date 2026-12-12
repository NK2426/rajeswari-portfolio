import NeuralBackground from "@/components/NeuralBackground";
import SkillNetwork from "@/components/SkillNetwork";
import { Scramble, Reveal, ScanCard, Odometer, GrowBar, ColumnBar } from "@/components/Motion";
import { Nav, SideDots, Typed, Story, Timeline, TimelineNode, CaseStack, AskRaji, Rich } from "@/components/Interactive";
import {
  KPIS, FUND, BRING, JOBS, CASES, BVSA, CADENCE, PLAN, SKILLS, GROWING, EDUCATION, CONTACT, DOCS,
} from "@/lib/content";

function Head({ eyebrow, title, grad, sub }: { eyebrow: string; title: string; grad?: string; sub?: string }) {
  return (
    <div className="head">
      <Reveal variant="fade"><span className="eyebrow">{eyebrow}</span></Reveal>
      <Reveal delay={0.08}><h2>{title}{grad && <> <span className="grad">{grad}</span></>}</h2></Reveal>
      {sub && <Reveal delay={0.2}><p>{sub}</p></Reveal>}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <NeuralBackground />
      <Nav />
      <SideDots />

      <main>
        {/* HERO */}
        <section className="hero wrap" id="top">
          <div className="hero-text">
            <Reveal variant="fade"><div className="chip"><span className="dot" />Open to Associate Lead · Finance PMO · Sustainability</div></Reveal>
            <Scramble as="h1" onMount delay={0.2} speed={0.8} text="Rajeswari" grad="Govindhan" className="name" />
            <Reveal delay={1.2}><p className="role">Finance <i>·</i> Programme coordination <i>·</i> People ops <i>·</i> HRIS</p></Reveal>
            <Reveal delay={1.4}><p className="tagline">Turning complex data into <span className="grad">clear decisions.</span></p></Reveal>
            <Typed />
            <Reveal delay={1.6}><p className="lede">Twenty years across accounting, NGO programme coordination, people operations, compliance and HRIS. I turn scattered inputs into reliable information, keep funds and actions traceable, and help leaders focus on outcomes.</p></Reveal>
            <Reveal delay={1.8}>
              <div className="btns">
                <a className="btn primary" href="#cases">View case studies →</a>
                <a className="btn ghost" href={DOCS.resume.href} download>Download resume ↓</a>
              </div>
            </Reveal>
          </div>
          <Reveal className="hero-visual" variant="fade" delay={0.3}>
            <div className="hud">
              <span className="c tl" /><span className="c tr" /><span className="c bl" /><span className="c br" />
              <span className="hud-t">Skills network · hover a cluster</span>
              <SkillNetwork />
            </div>
          </Reveal>
          <a className="scroll-cue" href="#path" aria-label="Scroll to my path"><i /></a>
        </section>

        {/* KPI */}
        <section className="kpis wrap" aria-label="Key numbers">
          {KPIS.map((k, i) => (
            <ScanCard key={k.label} className="kpi" delay={i * 0.1}>
              <div className="k">{k.label}</div>
              <div className="v">{"count" in k && k.count !== undefined ? <Odometer value={k.count} suffix={k.suffix} /> : k.text}</div>
              <div className="d">{k.tag}</div>
              <div className="bar"><GrowBar width={k.w} delay={0.3 + i * 0.1} /></div>
            </ScanCard>
          ))}
        </section>

        {/* MY PATH */}
        <section className="block wrap" id="path">
          <Head eyebrow="01 · My path" title="From the ledger to" grad="leadership insight" sub="Three chapters, one thread: numbers that leaders can trust." />
          <Story />
        </section>

        {/* WHAT I BRING */}
        <section className="block wrap" id="bring">
          <Head eyebrow="02 · What I bring" title="Built for the work of a" grad="Finance PMO" sub="Six things a Sustainability finance team needs, and where I've done each one before." />
          <div className="cards">
            {BRING.map((b, i) => (
              <ScanCard key={b.title} className="card" delay={(i % 3) * 0.12}>
                <div className="ic">{b.ic}</div><h3>{b.title}</h3><p>{b.body}</p>
              </ScanCard>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="block wrap" id="experience">
          <Head eyebrow="03 · Experience" title="Twenty years," grad="one thread" />
          <Timeline>
            {JOBS.map((j, i) => (
              <div className={`zrow ${i % 2 ? "r" : "l"}`} key={j.when}>
                <TimelineNode />
                <Reveal variant={i % 2 ? "right" : "left"}>
                  <article className="job panel">
                    <div className="when">{j.when}</div>
                    <h3>{j.title} <small>{j.org}</small></h3>
                    <ul>{j.points.map((p, k) => <li key={k}><Rich text={p} /></li>)}</ul>
                  </article>
                </Reveal>
              </div>
            ))}
          </Timeline>
        </section>

        {/* CASE STUDIES */}
        <section className="block wrap" id="cases">
          <Head eyebrow="04 · Case studies" title="Problem → approach →" grad="result" sub="Three examples from my resume of the kind of work a Finance PMO needs." />
          <CaseStack>
            {CASES.map((c, i) => (
              <article className="case panel" key={c.title}>
                <div className="case-main">
                  <span className="tag">{String(i + 1).padStart(2, "0")} · {c.tag}</span>
                  <h3>{c.title}</h3>
                  <dl>
                    <dt>Problem</dt><dd>{c.problem}</dd>
                    <dt>Approach</dt><dd>{c.approach}</dd>
                    <dt>Result</dt><dd>{c.result}{c.todo && <> <em>{c.todo}</em></>}</dd>
                  </dl>
                </div>
                <div className="case-side">
                  {c.chart ? (
                    <>
                      <h4>Budget vs actual</h4>
                      <div className="bvsa" role="img" aria-label="Illustrative budget versus actual chart">
                        {BVSA.map(([b, a], k) => (
                          <div key={k}><ColumnBar h={b} delay={k * 0.08} /><ColumnBar h={a} delay={k * 0.08 + 0.05} actual /></div>
                        ))}
                      </div>
                      <div className="legend"><span><b className="lb" />Budget</span><span><b className="la" />Actual</span><span className="note">illustrative</span></div>
                    </>
                  ) : (
                    <div className="case-big"><span>{String(i + 1).padStart(2, "0")}</span><small>{c.tag}</small></div>
                  )}
                </div>
              </article>
            ))}
          </CaseStack>
        </section>

        {/* GOVERNANCE */}
        <section className="block wrap" id="governance">
          <Head eyebrow="05 · How I work" title="A governance rhythm that" grad="keeps work moving" sub="The cadence I'd set up in the first 90 days, based on how I've handled budgets, funded programmes and audits." />
          <div className="gov">
            <ScanCard>
              <h4>Decision log · cadence</h4>
              <table><tbody>
                {CADENCE.map(c => <tr key={c.item}><td>{c.item}</td><td><span className={`pill ${c.kind}`}>{c.when}</span></td></tr>)}
              </tbody></table>
            </ScanCard>
            <ScanCard delay={0.1}>
              <h4>Fund utilisation · illustrative</h4>
              {FUND.map((f, i) => (
                <div className="frow" key={f.label}><span>{f.label}</span>
                  <div className="track"><GrowBar width={f.w} className={f.cls} delay={i * 0.15}>{f.value}</GrowBar></div>
                </div>
              ))}
              <p className="note">A monthly view I&apos;d give Programme Managers and leaders.</p>
            </ScanCard>
          </div>
          <div className="plan">
            {PLAN.map((p, i) => (
              <Reveal key={p.when} delay={i * 0.15} className="plan-step">
                <span className="pnode">{p.when.split(" ")[0]}</span>
                <b>{p.when}</b><p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ASK RAJI */}
        <section className="block wrap" id="ask">
          <Head eyebrow="06 · Ask Raji" title="Questions a hiring" grad="manager might ask" sub="Pick a question to see how I'd answer it." />
          <Reveal><AskRaji /></Reveal>
        </section>

        {/* SKILLS + EDUCATION */}
        <section className="block wrap" id="skills">
          <Head eyebrow="07 · Skills and education" title="Toolkit and" grad="qualifications" />
          <div className="skills">
            {SKILLS.map((s, i) => (
              <ScanCard key={s.title} delay={(i % 2) * 0.1}><h4>{s.title}</h4><div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></ScanCard>
            ))}
            <ScanCard delay={0.1}><h4>Growing into</h4><div className="tags soft">{GROWING.map(t => <span key={t}>{t}</span>)}</div><p className="note">I&apos;m keen to build hands-on experience with these in the role.</p></ScanCard>
          </div>
          <div className="edu">
            {EDUCATION.map(([t, s], i) => (
              <Reveal key={t} delay={(i % 3) * 0.08}><div className="edu-item"><b>{t}</b><span>{s}</span></div></Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="block wrap contact" id="contact">
          <ScanCard>
            <span className="eyebrow">08 · Contact</span>
            <h2>Let&apos;s make sustainability work <span className="grad">visible.</span></h2>
            <p>I&apos;m open to Associate Lead roles in Finance PMO and Sustainability.</p>
            <div className="btns">
              <a className="btn primary" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a className="btn ghost" href={CONTACT.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            </div>
            <div className="docs">
              {[DOCS.resume, DOCS.cover].map((d, i) => (
                <a key={d.href} className="doc" href={d.href} download>
                  <span className="doc-ic" aria-hidden="true"><i /><i /><i /></span>
                  <span className="doc-t"><b>{i === 0 ? "Resume" : "Cover letter"}</b><small>{d.meta}</small></span>
                  <span className="doc-dl" aria-hidden="true">↓</span>
                </a>
              ))}
            </div>
            <p className="sign">Rajeswari Govindhan</p>
          </ScanCard>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Rajeswari Govindhan · Chennai, India</footer>
    </>
  );
}
