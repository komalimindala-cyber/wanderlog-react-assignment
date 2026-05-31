import { useState } from "react";
import BucketListTabs from "../components/BucketList/BucketListTabs";
import WishList from "../components/BucketList/WishList";
import VisitedList from "../components/BucketList/VisitedList";

const BucketListPage = () => {
  const [activeTab, setActiveTab] =
    useState("wishlist");

  return (
    <div className="bucket-container">
      <BucketListTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {activeTab ===
      "wishlist" ? (
        <WishList />
      ) : (
        <VisitedList />
      )}
    </div>
  );
};

export default BucketListPage;