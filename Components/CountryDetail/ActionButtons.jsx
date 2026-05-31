import { useContext } from "react";
import {
  BucketListContext
} from "../../context/BucketListContext";

const ActionButtons = ({
  country
}) => {
  const {
    addToWishlist,
    addToVisited
  } = useContext(
    BucketListContext
  );

  return (
    <div className="action-buttons">
      <button
        className="bucket-btn"
        onClick={() =>
          addToWishlist(country)
        }
      >
        Add To Bucket List
      </button>

      <button
        className="visited-btn"
        onClick={() =>
          addToVisited(country)
        }
      >
        Mark As Visited
      </button>
    </div>
  );
};

export default ActionButtons;