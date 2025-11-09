import Header from "../components/layout/Header";
import Hero from "../components/sections/Hero";
import Countries from "../components/sections/Countries/Countries";
import GetReady from "../components/sections/GetReady";
import HowLong from "../components/sections/HowLong/HowLong";
import Footer from "../components/layout/Footer";

const Home = () => (
  <>
    <Header />
    <Hero />
    <Countries />
    <GetReady />
    <HowLong />
    <Footer />
  </>
);

export default Home;
