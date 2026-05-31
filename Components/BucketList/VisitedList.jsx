import { useContext } from "react";
import {
  BucketListContext
} from "../../context/BucketListContext";

const VisitedList = () => {
  const { visited } =
    useContext(
      BucketListContext
    );

  if (visited.length === 0) {
    return (
      <h3>
        No Visited Countries
      </h3>
    );
  }

  return (
    <div className="country-grid">
      {visited.map(country => (
        <div
          className="country-card"
          key={country.cca3}
        >
          <img
            src={country.flags.png}
            alt={
              country.name.common
            }
          />

          <div className="card-content">
            <h3>
              {
                country.name
                  .common
              }
            </h3>

            <p>
              {
                country.region
              }
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VisitedList;