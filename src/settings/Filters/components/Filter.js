import React from "react";
import { FilterIcon } from "../../../icons";

const Filter = (props) => {
  return (
    <div
      id="filter"
      className="form-filter"
      onClick={() => {
        props.onClikcOpen();
      }}
    >
      <img src={FilterIcon} alt="" />
    </div>
  );
};

export default Filter;
