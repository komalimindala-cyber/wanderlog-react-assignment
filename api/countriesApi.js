import axios from "axios";

export const getCountries = async () => {
  const response = await axios.get(
    "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3"
  );

  return response.data;
};

export const getCountryByCode = async code => {
  const response = await axios.get(
    `https://restcountries.com/v3.1/alpha/${code}`
  );

  return response.data[0];
};