import React from "react";
import TableElement from "./components/TableElement";
import TableHeaders from "./components/TableHeaders";

const Table = ({ objects, coloredBg }) => {
  return (
    <div className="table">
      <TableHeaders />
      {objects?.map((object) => (
        <TableElement {...object} coloredBg={coloredBg} />
      ))}
    </div>
  );
};

export default Table;
