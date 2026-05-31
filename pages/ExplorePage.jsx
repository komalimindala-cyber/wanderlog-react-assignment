import { useEffect, useState } from "react";
import { getCountries } from "../api/countriesApi";
import SearchBar from "../components/Explore/SearchBar";
import CountryGrid from "../components/Explore/CountryGrid";

const ExplorePage = () => {
  const [countries, setCountries] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    const data = await getCountries();
    setCountries(data);
  };

  const filteredCountries =
    countries.filter(country =>
      country.name.common
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="explore-container">
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CountryGrid
        countries={filteredCountries}
      />
    </div>
  );
};

export default ExplorePage;