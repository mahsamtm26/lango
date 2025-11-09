import personImg from "../../assets/images/person.svg"
import Button from "../ui/Button";


const Hero = () => {
    return(
    <section id="hero">
      <div className="container">
        <div className="banner">
          <div className="banner-content">
            <h1 className="banner-title">
              Learn Spanish Online from Native Teachers
            </h1>
            <p className="banner-desc">
              Grow your confidence in Spanish conversation, grammar and reading
              with live, online classes, professional teachers and a schedule
              that suits you.
            </p>
            <Button text="Get Started" href="#"/>
          </div>
          <img className="banner-img" src={personImg} alt="teacher" />
        </div>
      </div>
    </section>
  );
}

export default Hero