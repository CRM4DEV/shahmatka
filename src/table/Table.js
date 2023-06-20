import React from "react";
import TableElement from "./components/TableElement";
import TableHeaders from "./components/TableHeaders";

const Table = ({ objects }) => {
  return (
    <div className="table">
      <TableHeaders />
      {objects?.map((object) => (
        <TableElement {...object} />
      ))}
    </div>
  );
};

export default Table;
