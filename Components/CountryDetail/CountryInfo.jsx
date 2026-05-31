const CountryInfo = ({ country }) => {
  return (
    <>
      <img
        src={country.flags.png}
        alt={country.name.common}
      />

      <h1>{country.name.common}</h1>

      <p>
        <strong>Capital:</strong>{" "}
        {country.capital?.[0]}
      </p>

      <p>
        <strong>Region:</strong>{" "}
        {country.region}
      </p>

      <p>
        <strong>Population:</strong>{" "}
        {country.population.toLocaleString()}
      </p>

      <p>
        <strong>Timezones:</strong>{" "}
        {country.timezones?.join(", ")}
      </p>

      <p>
        <strong>Languages:</strong>{" "}
        {country.languages
          ? Object.values(
              country.languages
            ).join(", ")
          : "N/A"}
      </p>
    </>
  );
};

export default CountryInfo;