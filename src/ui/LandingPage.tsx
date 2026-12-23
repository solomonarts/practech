import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Box, CircuitBoard, Cog, Gauge, Menu, MoveUpRight, ShieldCheck, Wrench } from 'lucide-react';

const features = [
  { icon: Box, number: '01', title: 'Explore real equipment', text: 'Get to know the parts, systems and tools behind engineering work.' },
  { icon: Wrench, number: '02', title: 'Practice the procedure', text: 'Work through guided practicals in an interactive virtual workshop.' },
  { icon: Gauge, number: '03', title: 'Track your progress', text: 'Build competencies and keep a clear record of what you can do.' },
];

function Mechanism({ reduced }: { reduced: boolean }) {
  return <div className="machine-stage" aria-label="Animated technical illustration of a mechanical assembly">
    <div className="machine-grid" />
    <div className="machine-index index-a">FIG. 01 <span>DRIVE ASSEMBLY</span></div>
    <div className="orbit orbit-one" /><div className="orbit orbit-two" />
    <motion.div className="gear gear-large" animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}><Cog size={174} strokeWidth={0.65}/><i /></motion.div>
    <motion.div className="gear gear-small" animate={reduced ? undefined : { rotate: -360 }} transition={{ duration: 23, repeat: Infinity, ease: 'linear' }}><Cog size={91} strokeWidth={0.75}/><i /></motion.div>
    <div className="shaft shaft-a"/><div className="shaft shaft-b"/><div className="bearing bearing-a"/><div className="bearing bearing-b"/>
    <motion.div className="piston" animate={reduced ? undefined : { x: [0, 15, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}><span/><i/><b/></motion.div>
    <span className="light-sprite sprite-one"/><span className="light-sprite sprite-two"/><span className="light-sprite sprite-three"/><span className="light-sprite sprite-four"/><span className="light-sprite sprite-five"/>
    <div className="machine-measure measure-a">RPM <b>1,240</b></div><div className="machine-measure measure-b">TORQUE <b>35 N·m</b></div>
    <div className="machine-crosshair">＋</div><div className="machine-coords">X 04.20 <span>Y 12.08</span></div>
    <div className="machine-status"><span className="pulse-dot"/> SYSTEM NOMINAL</div>
  </div>;
}

export default function LandingPage() {
  const reduced = useReducedMotion();
  const reveal = (delay = 0) => ({ initial: { opacity: 0, y: reduced ? 0 : 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const } });
  return <main className="landing-page">
    <nav className="landing-nav"><a className="landing-brand" href="/"><span className="landing-brand-icon"><CircuitBoard size={19}/></span><span><b>PRACTECH</b><small>ENGINEERING WORKSHOP</small></span></a><div className="landing-links"><a href="#approach">The approach</a><a href="#disciplines">Disciplines</a></div><div className="landing-nav-actions"><a className="landing-login" href="/login">Sign in</a><a className="landing-join" href="/signup">Get started <ArrowRight size={14}/></a></div><a className="landing-mobile-cta" href="/signup" aria-label="Get started"><Menu size={19}/></a></nav>
    <section className="landing-hero">
      <div className="hero-copy"><motion.div {...reveal(.04)} className="landing-kicker"><span className="pulse-dot"/> BUILT FOR HANDS-ON THINKERS <i/></motion.div>
        <motion.h1 {...reveal(.12)}>Make engineering<br/><em>make sense.</em></motion.h1>
        <motion.p {...reveal(.2)}>Understand how things work by working with them. Practech gives you a place to explore equipment, practice procedures and grow practical engineering skills.</motion.p>
        <motion.div {...reveal(.28)} className="hero-actions"><a className="hero-primary" href="/signup">Enter the workshop <ArrowRight size={16}/></a><a className="hero-secondary" href="#approach">See how it works <ArrowDown size={15}/></a></motion.div>
        <motion.div {...reveal(.36)} className="hero-footnote"><ShieldCheck size={15}/><span>LEARN AT YOUR PACE</span><i/><span>BUILT AROUND PRACTICE</span></motion.div>
      </div>
      <motion.div {...reveal(.15)} className="hero-art"><Mechanism reduced={!!reduced}/></motion.div>
      <div className="hero-side-label">PRACTICAL ENGINEERING · VOL. 01</div>
      <a className="hero-scroll" href="#approach"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></a>
    </section>
    <section className="landing-proof" id="disciplines"><div className="proof-label"><span>THE WORKSHOP</span><i/></div><div className="discipline-line"><span>ONE SPACE.</span><b>FOUR DISCIPLINES.</b><div className="discipline-tags"><span>MECHANICAL</span><span>ELECTRICAL</span><span>CIVIL</span><span>MECHATRONICS</span></div></div><a href="/signup" className="proof-arrow" aria-label="Explore Practech"><MoveUpRight size={17}/></a></section>
    <section className="approach-section" id="approach"><div className="approach-heading"><div><span className="section-index">01 / A BETTER WAY TO LEARN</span><h2>From curious to<br/><em>capable.</em></h2></div><p>Engineering is learned by doing. Start with a system, get your bearings, and build confidence one practical step at a time.</p></div><div className="feature-grid">{features.map((feature, index) => <motion.article key={feature.number} className="feature-card" initial={{ opacity: 0, y: reduced ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .55, delay: index * .1 }}><div className="feature-top"><span>{feature.number} — 03</span><feature.icon size={18}/></div><h3>{feature.title}</h3><p>{feature.text}</p><div className="feature-rule"><i/></div></motion.article>)}</div></section>
    <footer className="landing-footer"><a className="landing-brand" href="/"><span className="landing-brand-icon"><CircuitBoard size={19}/></span><span><b>PRACTECH</b><small>ENGINEERING WORKSHOP</small></span></a><span>LEARN BY DOING. BUILD WHAT'S NEXT.</span><a href="/signup">Start learning <ArrowRight size={14}/></a></footer>
  </main>;
}
