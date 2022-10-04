import React from "react";
import FeedFactory_test from "./FeedFactory_test";

const FeedArray = [
  {
    id: 1,
    displayName: "Hong Gil Dong",
    feedImg: "",
    likes: 6,
    uploadedTime: "2022년 10월 1일",
  },
  {
    id: 2,
    displayName: "한글",
    feedImg: "",
    likes: 3,
    uploadedTime: "2022년 9월 30일",
  },
];
export default function Feed() {
  
  return (
    <>
      {FeedArray &&
        FeedArray.map((feed) => (
          <FeedFactory_test key={feed.id} feedObj={feed} />
        ))}
    </>
  );
}
