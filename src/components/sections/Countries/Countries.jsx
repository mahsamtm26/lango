import CountriesData from "./CountriesData";
import CountryCard from "./CountryCard";


const Countries = () => {
    return(
        <section id="countries">
          <div className="container">
            <div className="travel">
              <div className="travel_content">
                <h2>Truly Experience Foreign Countries</h2>
                <p>Travel around the world and meet millions of Spanish-speaking people</p>
              </div>
              <ul className="Countries_wrapper">
                  {CountriesData.map((country,i) => (
                    <CountryCard key={i} {...country} />
                  ))}
              </ul>
            </div>
          </div>
        </section>
    )
}

export default Countries