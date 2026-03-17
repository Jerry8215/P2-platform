import {
  faFire,
  faShieldAlt,
  faAmbulance,
  faQuestionCircle,
} from "@fortawesome/free-solid-svg-icons";
import React from "react";
import moment from 'moment-timezone';

export const getHulpverlenerProps = (hulpverlener) => {
  switch (hulpverlener.toLowerCase()) {
    case "brandweer":
      return { className: "red", icon: faFire };
    case "politie":
      return { className: "blue", icon: faShieldAlt };
    case "ambulance":
      return { className: "green", icon: faAmbulance };
    default:
      return { className: "", icon: faQuestionCircle }; // Default case if none match
  }
};

export const hoursAgo = (timestamp) => {
  const currentTime = new Date();
  const itemTime = new Date(timestamp);
  const timeDifference = Math.abs(currentTime - itemTime);
  
  // Check for seconds
  if (timeDifference < 60000) { // Less than a minute
    const seconds = Math.floor(timeDifference / 1000); // 1000 milliseconds in a second
    return `${seconds} seconden geleden`;
  } 
  
  // Check for minutes
  const minutes = Math.floor(timeDifference / 60000); // 60000 milliseconds in a minute
  if (minutes < 60) {
    return `${minutes} minuten geleden`;
  } 
  
  // For hours and beyond
  const hours = Math.floor(timeDifference / 3600000); // 3600000 milliseconds in an hour
  return `${hours} uur geleden`;
};


export const formatDescription = (description) => {
  let isFirstNumber = true;
  return description.split(/\s+/).map((word, index) => {
    // Adjusted regex to match six or more digits
    if (/\b\d{6,}\b/.test(word)) {
      if (isFirstNumber) {
        isFirstNumber = false;
        return word + " ";
      } else {
        return (
          <React.Fragment key={index}>
            <br />
            {word + " "}
          </React.Fragment>
        );
      }
    }
    return word + " ";
  });
};

export const formatDate = (timestamp, timezone = 'Europe/Amsterdam') => {
  return moment(timestamp).tz(timezone).format('DD-MM-YYYY HH:mm:ss');
};