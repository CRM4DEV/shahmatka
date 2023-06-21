import React from "react";

const ShowLegend = (props) => {
  return (
    <div
      id="show_legend"
      className="show-legend"
      onClick={() => {
        props.handleLegend();
      }}
    >
      <p>Показать легенду</p>
    </div>
  );
};

export default ShowLegend;
