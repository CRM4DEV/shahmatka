import React from "react";

const Range = (props) => {
  return (
    <div className="selectAction selectAction2">
      <p>{props.selected}</p>
      <form action="" className="flex a-center">
        <div className="rangeSelect flex a-center">
          <label>от</label>
          <input
            className="inputRange"
            value={props.min}
            onChange={(e) => {
              props.setMin(e)
            }}
          ></input>
        </div>
        <div className="rangeSelect flex a-center">
          <label>до</label>
          <input
            className="inputRange"
            value={props.max}
            onChange={(e) => {
              props.setMax(e)
            }}
          ></input>
        </div>
      </form>
    </div>
  );
};

export default Range;
