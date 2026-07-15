import Hero from "../components/Hero";
import TopBanners from "../components/TopBanners";
import About from "../components/About";
import HodNote from "../components/HodNote";
import Problems from "../components/Problems";
import RulesTerminal from "../components/RulesTerminal";
import Timeline from "../components/Timeline";
import RegisterCTA from "../components/RegisterCTA";
import Coordinators from "../components/Coordinators";

function Home() {
  return (
    <div className="home-sections">
      <TopBanners />
      <section className="snap-section"><Hero /></section>
      <section className="snap-section"><About /></section>
      <section className="snap-section"><HodNote /></section>
      <section className="snap-section"><Problems /></section>
      <section className="snap-section"><RulesTerminal /></section>
      <section className="snap-section"><Timeline /></section>
      <section className="snap-section"><RegisterCTA /></section>
      <section className="snap-section"><Coordinators /></section>
    </div>
  );
}

export default Home;
