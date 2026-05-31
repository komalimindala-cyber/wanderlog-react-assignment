import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCountryByCode } from "../api/countriesApi";
import CountryInfo from "../components/CountryDetail/CountryInfo";
import ActionButtons from "../components/CountryDetail/ActionButtons";

const CountryDetailPage = () => {
  const { code } = useParams();

  const [country, setCountry] =
    useState(null);

  useEffect(() => {
    fetchCountry();
  }, [code]);

  const fetchCountry = async () => {
    const data =
      await getCountryByCode(code);

    setCountry(data);
  };

  if (!country) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="country-detail">
      <CountryInfo country={country} />

      <ActionButtons
        country={country}
      />
    </div>
  );
};

export default CountryDetailPage;