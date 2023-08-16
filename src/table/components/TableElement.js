import React, { useState, useEffect } from "react";

const TableElement = (object) => {
  const [color, setColor] = useState(object.bar_color);

  useEffect(() => {
    const hexToRgba = (hex) => {
      // convert hex to RGB values
      const r = parseInt(hex?.substring(1, 3), 16);
      const g = parseInt(hex?.substring(3, 5), 16);
      const b = parseInt(hex?.substring(5, 7), 16);

      // create RGBA string
      const rgba = `rgba(${r}, ${g}, ${b}, 0.30)`;
      setColor(rgba);
    };

    hexToRgba(color);
  }, [color]);

  return (
    <tr className="table_values flex a-center" id={object.id}>
      {object.values?.map((obj) => (
        <td
          className="table_name"
          style={{
            background: object.coloredBg ? `${color}` : `white`,
            borderLeft:
              obj.title === "status" && `4px solid ${object.bar_color}`,
          }}
        >
          {obj.value}
        </td>
      ))}
    </tr>
  );
};

export default TableElement;
