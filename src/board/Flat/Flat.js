import React, { useState, useEffect } from "react";
// import { AreaIcon, BalconyIcon } from "../../icons";

const Flat = (props) => {
  const [color, setColor] = useState(props.bar_color)

  useEffect(() => {
    const hexToRgba = (hex) => {
      // convert hex to RGB values
      const r = parseInt(hex?.substring(1, 3), 16);
      const g = parseInt(hex?.substring(3, 5), 16);
      const b = parseInt(hex?.substring(5, 7), 16);

      // create RGBA string
      const rgba = `rgba(${r}, ${g}, ${b}, 0.30)`;
      setColor(rgba);
    }

    hexToRgba(color);
  }, [color]);

  return (
    <div className="flat" id={props.id} style={{ background: `${color}` }} onClick={props.onClick}>
      <div className="flat-top d-flex a-center j-center">
        <div className="flat-sale flat-top_detail">
          <p>{props.discount ? "+" : "-"}</p>
        </div>
        <div className="flat-elem flat-top_detail">
          <p>{props.secondariness}</p>
        </div>
        <div className="flat-rooms flat-top_detail">
          <p>{props.room_amount}</p>
        </div>
        <div className="flat-number flat-top_detail" style={{ backgroundColor: `${props.number_color}` }}>
          <p className={`${props.number_bold ? "bold" : ""}`}>№ {props.number}</p>
        </div>
      </div>
      <div className="flat-client d-flex j-center a-center">
        <p className={`${props.client_bold ? "bold" : ""}`}>{props.client}</p>
      </div>
      <div className="flat-status" style={{ backgroundColor: `${props.bar_color}` }}></div>
      <div className="flat-details">
        {props?.values?.map((value) => (
          <div className="flat-area flat-detail d-flex a-center">
            <img src={value.image} alt="" />
            <p>{value.label}</p>
            <p>{value.value}</p>
            <span>
              {value.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Flat;
