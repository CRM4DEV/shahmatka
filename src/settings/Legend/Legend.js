import React from "react";
import LegendStatus from "./components/LegendStatus";

const Legend = (props) => {
  return (
    <div className="legend d-flex a-center wrap">
      {props.legendData.map((data) => (
        <LegendStatus {...data} />
      ))}
    </div>
  );
};

export default Legend;
