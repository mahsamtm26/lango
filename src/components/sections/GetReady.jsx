import Button from "../ui/Button";

const GetReady = () => {
  return (
    <section id="get-ready">
      <div className="container">
        <div className="banner_wrapper">
          <div className="banner_title">
            <h2>
              Ready to start learning Spanish?
              <br />
              Let's try some!
            </h2>
          </div>
          <Button text="Get Started" href="#" />
        </div>
      </div>
    </section>
  );
};

export default GetReady;