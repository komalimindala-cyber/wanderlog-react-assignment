import { useContext } from "react";
import {
  BucketListContext
} from "../../context/BucketListContext";

const WishList = () => {
  const { wishlist } =
    useContext(
      BucketListContext
    );

  if (wishlist.length === 0) {
    return (
      <h3>
        No Countries Added Yet
      </h3>
    );
  }

  return (
    <div className="country-grid">
      {wishlist.map(country => (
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

export default WishList;