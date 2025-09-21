import React from "react";
import TableElement from "./components/TableElement";
import TableHeaders from "./components/TableHeaders";

const Table = ({ objects, coloredBg }) => {
  console.log(objects, "objects")
  return (
    <div className="table">
      <TableHeaders />
      {objects?.map((object) => (
        object?.map((elem) => (
          <TableElement {...elem} coloredBg={coloredBg} />
        ))
      ))}
    </div>
  );
};

export default Table;
