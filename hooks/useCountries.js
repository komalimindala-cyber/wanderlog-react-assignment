import { useEffect, useState } from "react";
import { getCountries } from "../api/countriesApi";

const useCountries = () => {
  const [countries, setCountries] =
    useState([]);

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    const data = await getCountries();
    setCountries(data);
  };

  return countries;
};

export default useCountries;