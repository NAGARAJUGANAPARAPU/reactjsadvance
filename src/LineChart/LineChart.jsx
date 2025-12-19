import Chart from "react-google-charts";
import React, { useEffect, useState } from "react";
import "./LineChat.css";

const LineChart = ({ prices }) => {
  const [data, setData] = useState([["date", "prices"]]);

  useEffect(() => {
    if (!prices || prices.length === 0) return;
    const formattedData = [
      ["date", "prices"],
      ...prices.map(([date, price]) => [
        new Date(date).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
        price,
         
      ]),
    ];

    setData(formattedData);
  }, [prices]);

  return (
    <div className="line-chart">
      <Chart chartType="LineChart" data={data} height="300px" width="700px" legendToggle />
      
    </div>
  );
};

export default LineChart;
