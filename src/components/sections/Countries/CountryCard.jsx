const CountryCard = ({flag, name , speakers}) => {
    return(
         <li>
      <div className="Country_card">
        <img src={flag} alt={`${name} Flag`} />
        <div className="country_card_text">
          <h3>{name}</h3>
          <p>{speakers}</p>
        </div>
      </div>
    </li>
    );
};

export default CountryCard