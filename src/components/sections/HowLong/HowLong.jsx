import LearningTime from "./LearningTime";
import CommonPhrases from "./CommonPhrases";

const HowLong = () => {
  return (
    <section id="how-long">
      <div className="container">
        <div className="info">
          <LearningTime />
          <CommonPhrases />
        </div>
      </div>
    </section>
  );
};

export default HowLong;
