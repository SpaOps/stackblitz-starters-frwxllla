"use client";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";

const BUY_URL = "https://accounts.getspaops.com/sign-up?redirect_url=https%3A%2F%2Fgetspaops.com%2Fportal";
const CALENDLY_URL = "https://calendly.com/corwin-getspaops/30min";

const c = {
  cream: "#FAF7F2",
  sand: "#F3ECE0",
  ink: "#1A1612",
  gold: "#B58E4C",
  muted: "#6B6560",
  line: "#E8E2D9",
  card: "#FFFFFF",
};

const css = `
  .ld *{box-sizing:border-box}
  .ld{background:${c.cream};color:${c.ink};font-family:'DM Sans',sans-serif;min-height:100vh}
  .ld h1,.ld h2,.ld h3{font-family:'Cormorant Garamond',serif;font-weight:400;color:${c.ink};letter-spacing:-0.01em}
  .ld h1{font-size:clamp(44px,8.5vw,84px);line-height:1.02}
  .ld h2{font-size:clamp(34px,5.5vw,54px);line-height:1.08;margin-bottom:24px}
  .ld h3{font-size:clamp(24px,3.4vw,30px);line-height:1.15;margin-bottom:10px}
  .ld em{font-style:italic;color:${c.gold}}
  .ld p{font-size:17px;line-height:1.7;font-weight:300;color:${c.muted}}
  .ld .wrap{max-width:1080px;margin:0 auto;padding:0 24px}
  .ld .sec{padding:88px 0}
  .ld .sand{background:${c.sand}}
  .ld .pill{display:inline-flex;align-items:center;justify-content:center;padding:18px 36px;border-radius:999px;font-family:'DM Sans',sans-serif;font-size:16px;font-weight:500;text-decoration:none;cursor:pointer;border:1.5px solid ${c.ink};transition:transform .2s ease,box-shadow .2s ease}
  .ld .pill:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,0,0,.14)}
  .ld .pill.dark{background:${c.ink};color:${c.cream}}
  .ld .pill.light{background:transparent;color:${c.ink};border-color:#CFC6B8}
  .ld .pill.onDark{background:${c.cream};color:${c.ink};border-color:${c.cream}}
  .ld .row{display:flex;flex-wrap:wrap;gap:14px;align-items:center}
  .ld .nav{position:sticky;top:0;z-index:20;background:${c.cream};border-bottom:1px solid ${c.line}}
  .ld .navin{display:flex;align-items:center;justify-content:space-between;height:76px}
  .ld .logo{display:inline-flex;align-items:center;gap:10px;font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:600;letter-spacing:.02em;text-decoration:none;color:${c.ink};cursor:pointer;background:none;border:none}
  .ld .links{display:flex;align-items:center;gap:30px}
  .ld .links a{font-size:15px;color:${c.ink};text-decoration:none}
  .ld .links a.pill{padding:12px 24px;font-size:14px;color:${c.cream}}
  .ld .burger{display:none;width:52px;height:52px;border-radius:50%;border:1px solid ${c.line};background:${c.cream};cursor:pointer;align-items:center;justify-content:center}
  .ld .menu{display:none}
  .ld .hero{padding:72px 0 64px}
  .ld .heroGrid{display:block}
  .ld .heroText{max-width:720px}
  .ld .heroShot{margin-top:56px}
  .ld .eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:${c.muted};margin-bottom:22px}
  .ld .shot{border-radius:28px;padding:22px;background:linear-gradient(135deg,#D9C4A0,#B89B72 55%,#8F7550);box-shadow:0 30px 60px rgba(60,40,10,.18)}
  .ld .shot img{display:block;width:100%;height:auto;border-radius:16px;background:#fff;cursor:zoom-in}
  .ld .zoomhint{font-size:13px;text-align:center;margin-top:10px;color:#8a837b}
  .ld .lb{position:fixed;inset:0;z-index:100;background:rgba(20,16,12,.9);overflow:auto;padding:24px;cursor:zoom-out}
  .ld .lb img{display:block;width:min(1600px,100%);min-width:min(900px,100%);height:auto;margin:40px auto;border-radius:10px;background:#fff}
  .ld .lb button{position:fixed;top:16px;right:16px;width:48px;height:48px;border-radius:50%;border:none;background:#FAF7F2;font-size:26px;line-height:1;cursor:pointer}
  .ld .stack{display:block}
  .ld .stackText{max-width:760px}
  .ld .stackShot{margin-top:48px}
  .ld .cap{font-size:15px;margin-top:16px;text-align:center}
  .ld .two{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start}
  .ld .docs{display:grid;grid-template-columns:1fr 1fr;gap:0 56px;margin-top:8px}
  .ld .doc{border-top:1px solid #D9D0C2;padding:28px 0}
  .ld .sop{background:${c.card};border:1px solid ${c.line};border-radius:14px;padding:36px 40px}
  .ld .sop h3{font-size:clamp(28px,4vw,38px);margin-bottom:22px;padding-bottom:22px;border-bottom:1px solid ${c.line}}
  .ld .sop dt{font-weight:500;font-size:17px;color:${c.ink};margin-top:20px}
  .ld .sop dd{font-size:17px;line-height:1.65;font-weight:300;color:${c.muted};margin-top:4px}
  .ld .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:8px}
  .ld .step{padding-top:20px;border-top:1px solid #D9D0C2}
  .ld .tag{display:inline-block;background:#F6E9D6;color:#9A5B2E;border-radius:999px;padding:3px 12px;font-size:13px}
  .ld .plans{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:stretch}
  .ld .plan{border-radius:18px;padding:44px 40px;display:flex;flex-direction:column}
  .ld .plan.pro{background:${c.card};border:1px solid ${c.line}}
  .ld .plan.con{background:${c.ink};color:${c.cream}}
  .ld .plan.con h3,.ld .plan.con .price{color:${c.cream}}
  .ld .plan.con p{color:#D8CFC2}
  .ld .price{font-family:'Cormorant Garamond',serif;font-size:72px;line-height:1;margin:18px 0 22px}
  .ld .price small{font-family:'DM Sans',sans-serif;font-size:18px;color:${c.muted}}
  .ld .plan .row{margin-top:auto;padding-top:28px}
  .ld .faq{border-top:1px solid #D9D0C2;padding:30px 0}
  .ld .final{border-radius:28px;padding:80px 32px;text-align:center;background:linear-gradient(135deg,#E9D8B8,#CDB48B 55%,#B59A70)}
  .ld .final .box{background:${c.cream};border-radius:24px;padding:56px 28px;max-width:560px;margin:0 auto}
  .ld .final .row{justify-content:center;flex-direction:column}
  .ld footer{border-top:1px solid ${c.line};padding:36px 0;text-align:center}
  .ld footer p{font-size:13px;line-height:1.6;margin-top:8px}
  @media (max-width:860px){
    .ld .heroShot,.ld .stackShot{margin-top:36px}
    .ld .shot{padding:14px;border-radius:20px}
    .ld .lb img{min-width:900px;margin:56px 0}
    .ld .sec{padding:64px 0}
    .ld .hero{padding:48px 0 40px}
    .ld .two,.ld .docs,.ld .plans,.ld .steps{grid-template-columns:1fr;gap:32px}
    .ld .docs{gap:0}
    .ld .links{display:none}
    .ld .burger{display:flex}
    .ld .menu{display:block;background:${c.cream};border-top:1px solid ${c.line};padding:8px 24px 24px}
    .ld .menu a{display:block;padding:16px 0;font-size:18px;color:${c.ink};text-decoration:none;border-bottom:1px solid ${c.line}}
    .ld .menu a.pill{margin-top:18px;border-bottom:1.5px solid ${c.ink};color:${c.cream};text-align:center}
    .ld .sop{padding:28px 24px}
    .ld .plan{padding:36px 28px}
    .ld .pill{width:100%}
    .ld .row{flex-direction:column;align-items:stretch}
    .ld .row .pill{width:100%}
    .ld .final{padding:48px 14px}
    .ld .navin .logo{font-size:30px}
  }
`;

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" focusable="false" style={{ flex: "none" }}>
      <rect width="512" height="512" rx="112" fill="#1A1612" />
      <path d="M132 268 L222 358 L384 166" fill="none" stroke="#B58E4C" strokeWidth="52" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Landing({ onStart }: { onStart: () => void }) {
  const { isSignedIn } = useUser();
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };
  const buy = () => { window.location.href = isSignedIn ? "/portal" : BUY_URL; };

  return (
    <div className="ld">
      <style>{css}</style>

      <header className="nav">
        <div className="wrap">
          <div className="navin">
            <button className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="SpaOps home">
              <LogoMark size={34} />
              <span>Spa<span style={{ color: c.gold }}>Ops</span></span>
            </button>
            <nav className="links" aria-label="Main">
              <a href="#how" onClick={go("how")}>How it works</a>
              <a href="#pricing" onClick={go("pricing")}>Pricing</a>
              <a href="/demo">Demo</a>
              <a href="/login">{isSignedIn ? "My portal" : "Client login"}</a>
              <a className="pill dark" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a call</a>
            </nav>
            <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M5 5l12 12M17 5L5 17" /> : <path d="M3 6h16M3 11h16M3 16h16" />}
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <div className="menu">
            <a href="#how" onClick={go("how")}>How it works</a>
            <a href="#pricing" onClick={go("pricing")}>Pricing</a>
            <a href="/demo">Demo</a>
            <a href="/login">{isSignedIn ? "My portal" : "Client login"}</a>
            <a className="pill dark" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a call</a>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="wrap heroGrid">
            <div className="heroText">
              <div className="eyebrow">Operations manuals and staff sign-offs for med spas</div>
              <h1>How to write SOPs <em>for a med spa</em></h1>
              <p style={{ margin: "26px 0 34px", maxWidth: 560 }}>
                Pick a recurring workflow and ask the staff who do it to walk you through it. Write who does what, in what order, and when to ask for help. Have a teammate test the draft, then share the current version and record who signs off.
              </p>
              <div className="row">
                <button className="pill dark" onClick={onStart}>Build your first SOP free</button>
                <a className="pill light" href="/demo">Try the live demo</a>
              </div>
              <p style={{ fontSize: 13, marginTop: 18 }}>Built for med spas · No credit card required</p>
            </div>
            <div className="heroShot">
              <div className="shot">
                <img src="/screens/library.webp" width={1600} height={1040} alt="The SpaOps procedure library showing four SOPs with staff sign-off counts" onClick={() => setZoom({ src: "/screens/library.webp", alt: "The SpaOps procedure library showing four SOPs with staff sign-off counts" })} />
              </div>
              <p className="cap" style={{ marginTop: 16, marginBottom: 0 }}>The SpaOps procedure library, shown with sample data.</p>
              <p className="zoomhint">Tap or click the image to enlarge</p>
            </div>
          </div>
        </section>

        {/* What is an SOP */}
        <section className="sec" id="how">
          <div className="wrap two">
            <h2>What is a <br />med spa SOP?</h2>
            <div>
              <p>
                A standard operating procedure (SOP) is a written set of instructions for doing one recurring task in your med spa. It tells staff when to start, who does what, when to hand off, and how to tell the task is complete. Your operations manual is the collection of those procedures.
              </p>
              <p style={{ marginTop: 20 }}>
                Start where staff regularly ask what to do or where work changes hands. Draft a short procedure for that workflow before trying to write the whole manual.
              </p>
            </div>
          </div>
        </section>

        {/* What to document */}
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2>What should you document?</h2>
            <div className="docs">
              <div className="doc">
                <h3>Front desk and patient intake</h3>
                <p>Cover intake forms, what to check at arrival, how to handle missing forms, and when to hand off to the treatment team.</p>
              </div>
              <div className="doc">
                <h3>Injectors and other treatment staff</h3>
                <p>Give each treatment its own procedure. Map who handles check-in, where to find the approved treatment protocol, and who gives aftercare instructions and follows up.</p>
              </div>
              <div className="doc">
                <h3>Room turnover and sanitation</h3>
                <p>Name who resets and restocks the room, where to find approved sanitation instructions, and how staff mark it ready.</p>
              </div>
              <div className="doc">
                <h3>Managers and new staff onboarding</h3>
                <p>Show managers how to set up access, assign procedures by role, arrange training, and check for missing sign-offs.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Write an SOP staff can follow */}
        <section className="sec sand">
          <div className="wrap">
            <h2>Write an SOP staff can follow</h2>
            <div className="steps">
              <div className="step">
                <h3>Write down how the work happens</h3>
                <p>Ask the person who does the task to walk you through a normal day and what changes when something is missing or goes wrong. Give the SOP a title staff would search for, name the role responsible, and state what starts and ends the workflow.</p>
              </div>
              <div className="step">
                <h3>Name the action and the handoff</h3>
                <p>Use one action per line in the order staff do it. Name the form, screen, or supply they need and where to find it. Write exceptions as clear if-then instructions so staff know when to stop and whom to ask.</p>
              </div>
              <div className="step">
                <h3>Test the draft with someone else</h3>
                <p>Ask another team member in that role to follow the draft without coaching. Fix anything they have to guess. Before publishing, have the appropriate clinical lead review treatment-related instructions and check your state's rules for clinical and legal requirements.</p>
              </div>
            </div>
            <div className="sop" style={{ marginTop: 56, maxWidth: 760 }}>
              <h3>Example SOP: New patient check-in</h3>
              <dl>
                <dt style={{ marginTop: 0 }}>Owner</dt>
                <dd>Front desk lead</dd>
                <dt>When to use it</dt>
                <dd>When a new patient arrives for their first appointment.</dd>
                <dt>What to do</dt>
                <dd>Open the appointment record. Check whether the required intake forms are complete. Once check-in is complete, notify the treatment team.</dd>
                <dt>If a form is missing</dt>
                <dd>Show the patient where to complete it. If they need help the front desk can't provide, contact the designated lead before marking the patient ready.</dd>
                <dt>When it is done</dt>
                <dd>The appointment record shows check-in is complete, and the treatment team has been notified.</dd>
              </dl>
            </div>
          </div>
        </section>

        {/* Sign-offs */}
        <section className="sec">
          <div className="wrap stack">
            <div className="stackText">
              <h2>Keep sign-offs up to date</h2>
              <p>
                Assign an owner to each SOP. When the process changes, have that person update the shared copy, date the new version, and tell staff what changed. Remove outdated copies from places your team still looks for instructions.
              </p>
              <p style={{ marginTop: 20 }}>
                Send the current version to the staff who use it and ask them to sign again. Record each person's name, the version they read, and the date they signed. Follow up with anyone who hasn't signed the current version.
              </p>
              <p style={{ marginTop: 20 }}>
                SpaOps gives staff one sign-off link. Every sign-off is dated. When a manager edits a procedure, earlier sign-offs are marked <span className="tag">before last edit</span> and staff sign again with the same link.
              </p>
              <div className="row" style={{ marginTop: 32 }}>
                <a className="pill light" href="/demo">Try the live demo</a>
              </div>
            </div>
            <div className="stackShot">
              <div className="shot">
                <img src="/screens/signoffs.webp" width={1600} height={1062} alt="SpaOps staff sign-off table with dated sign-offs and before last edit markers" onClick={() => setZoom({ src: "/screens/signoffs.webp", alt: "SpaOps staff sign-off table with dated sign-offs and before last edit markers" })} />
              </div>
              <p className="cap" style={{ marginTop: 16, marginBottom: 0 }}>Staff sign-offs, shown with sample data.</p>
              <p className="zoomhint">Tap or click the image to enlarge</p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="sec sand" id="pricing">
          <div className="wrap">
            <h2>Simple pricing</h2>
            <div className="plans">
              <div className="plan pro">
                <h3>Pro</h3>
                <div className="price">$299<small> /mo</small></div>
                <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 500, fontSize: 22 }}>One location</h3>
                <p>Create and edit your SOPs, share the staff library, and track dated staff sign-offs. Includes a guided onboarding call and email support.</p>
                <div className="row">
                  <button className="pill dark" onClick={buy}>{isSignedIn ? "Go to my portal" : "Get started with Pro"}</button>
                </div>
              </div>
              <div className="plan con">
                <h3>Concierge</h3>
                <div className="price">$499<small style={{ color: "#BFB5A6" }}> /mo</small></div>
                <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 500, fontSize: 22 }}>Up to 3 locations</h3>
                <p>Everything in Pro, plus more hands-on help building your first library and reviewing your workflows: a monthly review call, up to 2 SOP revisions from us each month, and priority support.</p>
                <div className="row">
                  <button className="pill onDark" onClick={buy}>{isSignedIn ? "Go to my portal" : "Get started with Concierge"}</button>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 15, marginTop: 28 }}>
              Founding customer pricing stays locked for as long as you stay subscribed. No contracts. Cancel anytime.{" "}
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" style={{ color: c.ink }}>Prefer to talk first? Book a 15-minute call.</a>
            </p>
          </div>
        </section>

        {/* Done for you */}
        <section className="sec">
          <div className="wrap two">
            <h2>Get your manual written for you</h2>
            <div>
              <p>
                SpaOps asks your team 6 questions about how your med spa runs and uses the answers to draft an operations manual for every role, treatment, and workflow. We aim to have your staff portal live within 7 days of your onboarding call.
              </p>
              <p style={{ marginTop: 20 }}>
                Managers get admin access to create and update procedures. The rest of the team can view the shared library and sign off on any phone.
              </p>
              <div className="row" style={{ marginTop: 32 }}>
                <a className="pill dark" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a call</a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ maxWidth: 820 }}>
            <h2>Med spa SOP questions</h2>
            <div className="faq">
              <h3>What should every med spa SOP include?</h3>
              <p>Give it a clear title, a responsible role, a trigger, and actions in the order staff do them. Include what to do if something goes wrong, how to know the work is complete, and a version or edit date.</p>
            </div>
            <div className="faq">
              <h3>Which SOP should I write first?</h3>
              <p>Pick a recurring workflow that causes confusion, such as new patient intake or room turnover. Start where staff ask the same questions or aren't sure who takes over next.</p>
            </div>
            <div className="faq">
              <h3>Can I use the same SOP at every location?</h3>
              <p>Use one shared procedure when staff do the work the same way. Make local differences explicit, such as who handles an exception or where supplies are stored. Check the rules in each state where you operate.</p>
            </div>
            <div className="faq">
              <h3>When should I update a med spa SOP?</h3>
              <p>Update it when the workflow, equipment, responsible role, or applicable rules change. Date the new version, explain what changed, and ask the affected staff to sign off again.</p>
            </div>
            <div className="faq">
              <h3>Does a sign-off mean someone has completed training?</h3>
              <p>No. A sign-off records that someone acknowledged a version of the procedure. If the task requires training or a skills check, track that separately.</p>
            </div>
            <div className="faq" style={{ borderBottom: `1px solid #D9D0C2` }}>
              <h3>Who should review treatment SOPs?</h3>
              <p>Have the appropriate clinical lead review your treatment SOPs. Check your state's rules rather than relying on a generic template for clinical and legal requirements.</p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section style={{ padding: "0 0 88px" }}>
          <div className="wrap">
            <div className="final">
              <div className="box">
                <h2 style={{ marginBottom: 28 }}>Stop being the manual. Give your team <em>one.</em></h2>
                <div className="row">
                  <button className="pill dark" onClick={onStart}>Build your first SOP free</button>
                  <a className="pill light" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a call</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {zoom && (
        <div className="lb" role="dialog" aria-label="Enlarged screenshot" onClick={() => setZoom(null)}>
          <button aria-label="Close" onClick={() => setZoom(null)}>×</button>
          <img src={zoom.src} alt={zoom.alt} />
        </div>
      )}

      <footer>
        <div className="wrap">
          <div className="logo" style={{ cursor: "default" }}><LogoMark size={34} /><span>Spa<span style={{ color: c.gold }}>Ops</span></span></div>
          <p>SpaOps generates draft procedures for your medical director to review. It does not provide medical or legal advice, and no patient information should be entered.</p>
          <p>© 2026 SpaOps · Built for med spas · <a href="/login" style={{ color: c.muted }}>Client login</a></p>
        </div>
      </footer>
    </div>
  );
}
