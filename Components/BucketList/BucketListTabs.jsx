const BucketListTabs = ({
  activeTab,
  setActiveTab
}) => {
  return (
    <div className="bucket-tabs">
      <button
        onClick={() =>
          setActiveTab("wishlist")
        }
      >
        Wishlist
      </button>

      <button
        onClick={() =>
          setActiveTab("visited")
        }
      >
        Visited
      </button>
    </div>
  );
};

export default BucketListTabs;