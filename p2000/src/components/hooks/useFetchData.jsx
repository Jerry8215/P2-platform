import { useCallback } from "react";
import axios from "axios";

export const useFetchData = (region, setData) => {
  return useCallback(async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/${region}`, {
        headers: {
          "X-API-Key": process.env.REACT_APP_API_KEY,
        },
      });
      const filteredData = response.data.filter((item) => {
        const itemTime = new Date(item.timestamp);
        const currentTime = new Date();
        const timeDifference = Math.abs(currentTime - itemTime);
        const hoursDifference = Math.floor(timeDifference / 3600000); // 3600000 milliseconds in an hour
        return hoursDifference <= 24; // Filter items with timestamp not longer ago than 24 hours
      });
      setData(filteredData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, [region, setData]);
};
