import React from "react";

const LegendStatus = (props) => {
  return (
    <div className="legend-status d-flex a-center">
      <div
        className="legend-status_color"
        style={{ backgroundColor: `${props.bar_color}` }}
      >
        {props.value}
      </div>
      <p>{props.label}</p>
    </div>
  );
};

export default LegendStatus;
