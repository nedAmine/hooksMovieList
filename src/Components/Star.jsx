import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

function Star({ rating }) {
  // secure the rate between 1 et 5
  const safeRating = Math.min(Math.max(rating, 1), 5);

  return (
    <div className="rateStar">
      {Array.from({ length: 5 }, (_, index) => (
        <FontAwesomeIcon
          key={index}
          icon={faStar}
          style={{
            color: index < safeRating ? "gold" : "#ccc",
            fontSize: "24px",
          }}
        />
      ))}
    </div>
  );
}

export default Star;
