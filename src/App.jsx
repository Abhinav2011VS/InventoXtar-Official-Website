import { useEffect, useMemo, useState } from "react";

const avatar = "https://avatars.githubusercontent.com/u/152204613?v=4";

const projects = [
  { title: "Flowstate", category: "software", label: "Software", code: "TOOLKIT", status: "2025", visual: "orbit", description: "A focused workspace for turning scattered thoughts into momentum." },
  { title: "Copper & Co.", category: "minecraft", label: "Minecraft mod", code: "MOD", status: "1.21+", visual: "copper", description: "More ways to build, tinker, and make your world yours." },
  { title: "Afterglow", category: "minecraft", label: "Datapack", code: "DATAPACK", status: "1.20+", visual: "night", description: "A little more magic for the hours after the sun goes down." },
  { title: "Moment Zero", category: "games", label: "Game prototype", code: "GAME", status: "In progress", visual: "arcade", description: "A tiny arcade game about timing, risk, and one more run." },
  { title: "Signal / Local", category: "software", label: "Utility", code: "UTILITY", status: "Open source", visual: "signal", description: "Small, dependable tools for a calmer digital life." },
  { title: "Field Notes", category: "minecraft", label: "Server plugin", code: "PLUGIN", status: "Coming soon", visual: "meadow", description: "Gentle systems that make multiplayer worlds feel alive." },
];

const games = [
  { name: "Forza Horizon 5", type: "Open road", image: "https://cdn.mos.cms.futurecdn.net/hPEGE7FBkGkRm86CKBFEcU-1920-80.jpg", color: "#e5aa5e", glow: "#a96a37", wide: true },
  { name: "Minecraft", type: "Build & explore", image: "https://gamerjournalist.com/wp-content/uploads/2022/06/minecraft-banner-ideas-featured.jpg?w=1200", color: "#99b878", glow: "#4b704e", wide: true },
  { name: "Genshin Impact", type: "Teyvat", image: "https://assetsio.gnwcdn.com/Genshin-Impact-Version-7-2-Livestream-Header.jpg?width=690&quality=85&format=jpg&dpr=3&auto=webp", color: "#d9b4e9", glow: "#745c9b" },
  { name: "Wuthering Waves", type: "Resonance", image: "https://hw-media-cdn-mingchao.kurogame.com/object/1790611200000/dngsdsx5ljkeowz86m-1790680670533.jpg", color: "#8bbbc7", glow: "#3d6c78" },
  { name: "Among Us", type: "Impostor", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxPzI0q3aKmTH33vLWuGCQur0MiVNzTC73K9ku8wqMuA&s=10", color: "#e58278", glow: "#894843" },
];

const visualMarkup = {
  orbit: <><div className="app-window"><div className="window-bar"><i /><i /><i /></div><div className="app-sidebar" /><div className="app-lines"><b /><b /><b /><b /></div></div><strong>flow<span>state</span></strong></>,
  copper: <><div className="block-scene"><div className="block-grass" /><div className="block-dirt" /><div className="block-stone" /></div><small>BUILD<br />BEYOND</small></>,
  night: <><div className="datapack-book"><span>✦</span></div><div className="moon">☾</div><div className="stars">·  ·  *<br />  · *  ·</div></>,
  arcade: <><div className="controller"><span /><i /><b /></div><div className="arcade-grid" /></>,
  signal: <><div className="terminal-window"><div>&gt; sync --local</div><div>&gt; status: ready</div><div>&gt; _</div></div><div className="signal-line" /></>,
  meadow: <><div className="plugin-landscape"><i /><b /><span /></div><div className="meadow-word">FIELD<br />NOTES</div><span className="meadow-sun">✹</span></>,
};

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);
  return path.replace(/\/+$/, "") || "/";
}

function navigate(event, href) {
  if (href.startsWith("http") || href.startsWith("mailto:")) return;
  event.preventDefault();
  window.history.pushState({}, "", href);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function Link({ href, children, className = "", onClick, ...props }) {
  return <a className={className} href={href} onClick={(event) => { onClick?.(event); navigate(event, href); }} {...props}>{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const currentPath = usePath();
  const links = [["/work/", "Work"], ["/about/", "About"], ["/process/", "Process"], ["/play/", "Play"]];
  useEffect(() => {
    const closeMenu = () => setOpen(false);
    window.addEventListener("popstate", closeMenu);
    return () => window.removeEventListener("popstate", closeMenu);
  }, []);
  useEffect(() => setOpen(false), [currentPath]);
  return <header className="site-header">
    <Link className="brand" href="/"><img className="brand-avatar" src={avatar} alt="" /><span>Invento<span className="brand-accent">Xtar</span></span></Link>
    <button className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>Menu <span className="menu-icon" aria-hidden="true"><i /><i /></span></button>
    <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} onClick={() => setOpen(false)}>
      {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="nav-cta" href="/contact/">Let's talk <span>↗</span></Link>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="site-footer section-shell"><Link className="brand" href="/"><img className="brand-avatar" src={avatar} alt="" /><span>Invento<span className="brand-accent">Xtar</span></span></Link><p>© 2025 InventoXtar. Made from a curious corner of the internet.</p><div className="footer-links"><Link href="/work/">Work</Link><Link href="/about/">About</Link><Link href="/play/">Play</Link><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a></div></footer>;
}

function useReveals(dependencies = []) {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: "0px 0px -35px" });
    items.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 70}ms`);
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, dependencies);
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <button className={`back-to-top${visible ? " is-visible" : ""}`} type="button" aria-label="Go to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ <span>Top</span></button>;
}

function Shell({ children, pageClass = "" }) {
  useReveals([pageClass]);
  return <><div className="page-glow page-glow--one" /><div className="page-glow page-glow--two" /><Header />{children}<Footer /><BackToTop /></>;
}

function Home() {
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => projects.filter((project) => filter === "all" || project.category === filter), [filter]);
  useReveals([filter]);
  return <Shell><main id="top">
    <section className="hero section-shell"><div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> Independent creator · Online</p><h1>Small team.<br /><em>Big worlds.</em></h1><p className="hero-intro">InventoXtar is a one-person creative lab making useful software, playful games, and unforgettable experiences for curious people.</p><div className="hero-actions"><Link className="button button--primary" href="/work/">Explore the work <span>↗</span></Link><Link className="text-link" href="/about/">What is InventoXtar? <span>↗</span></Link></div></div><div className="hero-art" aria-label="InventoXtar idea engine emblem"><div className="maker-grid" /><div className="idea-engine"><div className="engine-halo" /><div className="engine-core"><span>IX</span><i /></div><div className="engine-path engine-path--one"><b>&lt;/&gt;</b></div><div className="engine-path engine-path--two"><b>✦</b></div><div className="engine-path engine-path--three"><b>◈</b></div><div className="engine-node engine-node--one" /><div className="engine-node engine-node--two" /><div className="engine-node engine-node--three" /></div><div className="art-label art-label--top">IDEAS<br /><b>IN MOTION</b></div><div className="art-label art-label--bottom">INVENTOXTAR <span>✳</span> SOLO DEV</div></div></section>
    <div className="ticker" aria-label="What InventoXtar makes"><div className="ticker-track">{["SOFTWARE", "MINECRAFT MODS", "GAMES", "DATAPACKS", "GOOD IDEAS", "SOFTWARE", "MINECRAFT MODS", "GAMES", "DATAPACKS", "GOOD IDEAS"].map((item, index) => <span key={`${item}-${index}`}>{index % 2 ? item : <>{item}</>} {index < 9 && <i>✦</i>}</span>)}</div></div>
    <section className="section-shell work-section"><SectionHeading eyebrow="01 / Selected work" title={<>Things I’ve<br /><em>made.</em></>} note="A growing collection of tools, worlds, and experiments. Built with care, released with curiosity." /><div className="filter-row" role="group" aria-label="Filter projects">{["all", "software", "minecraft", "games"].map((item) => <button key={item} className={`filter-button${filter === item ? " is-active" : ""}`} onClick={() => setFilter(item)}>{item[0].toUpperCase() + item.slice(1)} <span>{String(item === "all" ? projects.length : projects.filter((project) => project.category === item).length).padStart(2, "0")}</span></button>)}</div><div className="project-grid">{filtered.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div></section>
    <AboutSection /><ProcessSection /><PlayTeaser /><ContactTeaser />
  </main></Shell>;
}

function SectionHeading({ eyebrow, title, note }) { return <div className="section-heading reveal"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><p className="section-note">{note}</p></div>; }
function ProjectCard({ project, index }) { return <article className={`project-card reveal${index % 4 === 0 ? " project-card--wide" : ""}`} data-category={project.category}><div className={`project-visual visual--${project.visual}`}><span className="visual-code">{String(projects.indexOf(project) + 1).padStart(2, "0")} / {project.code}</span>{visualMarkup[project.visual]}</div><div className="project-meta"><span>{project.label}</span><span>{project.status}</span></div><h3>{project.title}</h3><p>{project.description}</p><Link href="/work/" className="card-link">View project ↗</Link></article>; }
function AboutSection() { return <section className="about-section section-shell"><div className="about-stamp reveal">✦<br /><small>MADE<br />WITH<br />INTENT</small></div><div className="about-copy reveal"><p className="eyebrow">02 / The person behind it</p><h2>Making room<br />for <em>wonder.</em></h2></div><div className="about-text reveal"><p>Hi, I’m the solo developer behind InventoXtar. I like taking a weird idea, giving it a sturdy foundation, and seeing where it goes.</p><p>From a quality-of-life tool to a whole new game mechanic, every project starts with the same question: <strong>could this make someone’s day a little better?</strong></p><Link className="text-link" href="/about/">Say hello <span>↗</span></Link></div></section>; }
function ProcessSection() { return <section className="process-section section-shell"><SectionHeading eyebrow="03 / How it comes together" title={<>Curiosity<br /><em>→ craft.</em></>} note="No bloated process. Just good questions, thoughtful iterations, and a stubborn eye for the details." /><div className="process-grid">{[["01", "Explore", "Start with the spark. Find the interesting problem hiding underneath the obvious one."], ["02", "Make", "Turn the rough idea into something real, testable, and surprisingly fun to use."], ["03", "Refine", "Polish the edges, sweat the small stuff, and make sure it feels as good as it works."]].map(([number, title, text]) => <div className="process-step reveal" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>; }
function PlayTeaser() { return <section className="play-section section-shell"><SectionHeading eyebrow="04 / When I’m not building" title={<>Player<br /><em>one.</em></>} note="Games are part of the inspiration too — worlds to explore, systems to study, and plenty of one more run." /><div className="game-shelf">{games.map((game, index) => <article className={`game-card reveal${game.wide ? " game-card--wide" : ""}`} style={{ "--game-color": game.color, "--game-glow": game.glow, "--game-image": `url('${game.image}')` }} key={game.name}><div className="game-card__banner"><span className="game-card__banner-kicker">GAME UNIVERSE</span><span className="game-card__banner-title">{game.name}</span></div><span className="game-card__number">{String(index + 1).padStart(2, "0")} / PLAY</span><h3 className="game-card__name">{game.name}</h3><span className="game-card__type">{game.type}</span></article>)}</div><Link className="text-link" href="/play/">See the full player shelf <span>↗</span></Link></section>; }
function ContactTeaser() { return <section className="contact-section section-shell"><div className="contact-star">✳</div><p className="eyebrow">05 / Your turn</p><h2>Ideas into<br /><em>reality.</em></h2><p>Have an idea? I can’t promise every experiment will work perfectly, but I’ll give it a thoughtful try and keep learning until it gets closer.</p><Link className="button button--light" href="/contact/">Share an idea <span>↗</span></Link></section>; }

const pageContent = {
  "/work": { className: "work-page", eyebrow: "01 / Selected work", title: <>Built with<br /><em>curiosity.</em></>, lede: "A temporary home for software, Minecraft mods, plugins, datapacks, and game experiments. New work will land here as it becomes ready to share." },
  "/about": { className: "about-page", eyebrow: "02 / The person behind it", title: <>One developer.<br /><em>Many directions.</em></>, lede: "InventoXtar is my independent corner of the internet — a place for software, games, Minecraft projects, and experiments that are worth making." },
  "/process": { className: "process-page", eyebrow: "03 / How it comes together", title: <>From spark<br /><em>to something real.</em></>, lede: "No bloated process. Just good questions, thoughtful iterations, and a stubborn eye for the details." },
  "/contact": { className: "contact-page", eyebrow: "05 / Your turn", title: <>Ideas into<br /><em>reality.</em></>, lede: "Have an idea? I can’t promise every experiment will work perfectly, but I’ll give it a thoughtful try and keep learning until it gets closer." },
};

function Subpage({ page }) {
  useReveals([page.className]);
  return <Shell><main className={`subpage-main section-shell ${page.className}`}><p className="eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p className="subpage-lede">{page.lede}</p>{page.className === "work-page" && <><div className="work-status"><span><b>06</b> directions</span><span><b>01</b> independent creator</span><span><b>∞</b> experiments ahead</span></div><div className="subpage-grid work-grid"><InfoCard label="SOFTWARE / 02" title="Tools with a point of view." text="Useful, focused software for turning scattered thoughts into momentum. Designed around clarity, not feature overload." href="/contact/" link="Discuss a tool" /><InfoCard label="MINECRAFT / 03" title="More worlds to explore." text="Mods, plugins, and datapacks that add texture to play — without getting in the way of the fun." href="/play/" link="See the inspiration" /><InfoCard label="GAMES / 01" title="Small ideas, playable." text="Experiments where mechanics and atmosphere meet. Some ship, some teach me what to build next." href="/contact/" link="Share an idea" /></div><div className="subpage-callout work-callout"><span>WHAT IS NEXT</span><h2>More projects will appear here as they become ready to share.</h2></div></>}{page.className === "about-page" && <div className="subpage-callout"><span>THE PRINCIPLE</span><h2>Make something that gives people a reason to stay curious.</h2></div>}{page.className === "process-page" && <div className="subpage-steps">{[["01", "Explore", "Find the interesting problem hiding underneath the obvious one."], ["02", "Make", "Build a rough, testable version and learn from using it."], ["03", "Refine", "Polish the details until the experience feels right."]].map(([number, title, text]) => <article key={number}><span>{number}</span><h2>{title}</h2><p>{text}</p></article>)}</div>}{page.className === "contact-page" && <Link className="button button--primary" href="mailto:hello@inventoxtar.dev">hello@inventoxtar.dev <span>↗</span></Link>}{page.className !== "contact-page" && <Link className="button button--primary" href={page.className === "process-page" ? "/contact/" : page.className === "about-page" ? "/work/" : "/"}>{page.className === "process-page" ? "Start a conversation" : page.className === "about-page" ? "See the work" : "Back to home"} <span>↗</span></Link>}</main></Shell>;
}

function InfoCard({ label, title, text, href, link }) { return <article><span>{label}</span><h2>{title}</h2><p>{text}</p><Link href={href}>{link} ↗</Link></article>; }
function PlayPage() { useReveals(["play-page"]); return <Shell><main className="subpage-main section-shell play-page"><p className="eyebrow">04 / When I’m not building</p><h1>Player<br /><em>one.</em></h1><p className="subpage-lede">Games are part of the inspiration: worlds to explore, systems to study, and plenty of “one more run.” This is the current rotation, not a leaderboard.</p><div className="play-stats"><span><b>05</b> current worlds</span><span><b>∞</b> new things to discover</span><span><b>01</b> curious developer</span></div><div className="play-library">{games.map((game, index) => <article className={`play-game play-game--${["forza", "minecraft", "genshin", "wuwa", "among"][index]} reveal`} key={game.name}><div className="play-game__image" style={{ backgroundImage: `url('${game.image}')` }} /><div className="play-game__shade" /><div className="play-game__content"><span>{String(index + 1).padStart(2, "0")} / {game.type.toUpperCase()}</span><h2>{game.name}</h2><p>{["Open roads, bright skies, and the perfect line through a corner.", "Infinite building space and a constant source of ideas.", "Big worlds, small details, and characters that make exploration feel personal.", "Atmosphere, movement, and a soundtrack for late-night sessions.", "Simple rules, readable characters, and excellent suspicious energy."][index]}</p></div></article>)}</div><div className="play-note"><span>THE TAKEAWAY</span><p>The best games make a system feel like a place. That is the kind of feeling I want to bring into my own work.</p></div><Link className="button button--primary" href="/">Back to home <span>↗</span></Link></main></Shell>; }

export default function App() {
  const path = usePath();
  const page = pageContent[path];
  if (path === "/") return <Home />;
  if (path === "/play") return <PlayPage />;
  return page ? <Subpage page={page} /> : <Subpage page={{ className: "contact-page", eyebrow: "404 / Not found", title: <>That page<br /><em> wandered off.</em></>, lede: "This route is not ready yet, but the rest of InventoXtar is still here." }} />;
}
