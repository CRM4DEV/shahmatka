import React, { useState, useEffect } from "react";
// import { AreaIcon, BalconyIcon } from "../../icons";

const Flat = (props) => {
  const [color, setColor] = useState(props.bar_color);
  const [details, showDetails] = useState(false);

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

  return props.selectedId === "Плитка+" ? (
    <div
      className="flat flex a-center j-center"
      style={
        props.selectedId === "Плитка"
          ? { background: `white` }
          : props.selectedId === "Плитка+"
          ? {
              background: `${color}`,
              minWidth: 60,
              height: 60,
              color: "#1B272F",
              fontWeight: 700,
              fontSize: 24,
              position: "relative",
            }
          : { background: `${color}` }
      }
      onClick={() => {
        showDetails(!details);
      }}
    >
      <p>{props.room_amount}</p>
      {details && (
        <div
          className="flat"
          id={props.id}
          style={{
            background: `white`,
            position: "absolute",
            top: "50%",
            left: "50%",
            zIndex: 2,
          }}
          onClick={props.onClick}
        >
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
            <div
              className="flat-number flat-top_detail"
              style={
                props.selectedId === "Плитка"
                  ? { backgroundColor: `#1C61EA` }
                  : { backgroundColor: `${props.number_color}` }
              }
            >
              <p className={`${props.number_bold ? "bold" : ""}`}>
                № {props.number}
              </p>
            </div>
          </div>
          <div className="flat-client d-flex j-center a-center">
            <p className={`${props.client_bold ? "bold" : ""}`}>
              {props.client}
            </p>
          </div>
          <div
            className="flat-status"
            style={{ backgroundColor: `${props.bar_color}` }}
          ></div>
          <div
            className={
              props.selectedId === "Плитка" || props.selectedId === "Плитка+"
                ? "flat-details reverse"
                : "flat-details"
            }
          >
            {props?.values?.map((value) => (
              <div className="flat-area flat-detail d-flex a-center">
                <img src={value.image} alt="" />
                {props.selectedId === "Плитка" ||
                props.selectedId === "Плитка+" ? null : (
                  <p>{value.label}</p>
                )}
                <p>{value.value}</p>
                <span>{value.type}</span>
                {value.label == "Общая площадь" &&
                  (props.selectedId === "Плитка" ||
                    props.selectedId === "Плитка+") && (
                    <div style={{ paddingLeft: "8px" }}></div>
                  )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  ) : (
    <div
      className="flat"
      id={props.id}
      style={
        props.selectedId === "Плитка"
          ? { background: `white` }
          : {
              background: `${color}`,
            }
      }
      onClick={props.onClick}
    >
      <div
        className="flat_parent"
        id={props.id}
        onClick={() => {
          props.setAsideBody({ id: props.id });
        }}
      >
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
          <div
            className="flat-number flat-top_detail"
            style={
              props.selectedId === "Плитка"
                ? { backgroundColor: `#1C61EA` }
                : { backgroundColor: `${props.number_color}` }
            }
          >
            <p className={`${props.number_bold ? "bold" : ""}`}>
              № {props.number}
            </p>
          </div>
        </div>
        <div className="flat-client d-flex j-center a-center">
          <p className={`${props.client_bold ? "bold" : ""}`}>{props.client}</p>
        </div>
        <div
          className="flat-status"
          style={{ backgroundColor: `${props.bar_color}` }}
        ></div>
        <div
          className={
            props.selectedId === "Плитка"
              ? "flat-details reverse"
              : "flat-details"
          }
        >
          {props?.values?.map((value) => (
            <div className="flat-area flat-detail d-flex a-center">
              <img src={value.image} alt="" />
              {props.selectedId === "Плитка" ? null : <p>{value.label}</p>}
              <p>{value.value}</p>
              <span>{value.type}</span>
              {value.label == "Общая площадь" &&
                props.selectedId === "Плитка" && (
                  <div style={{ paddingLeft: "8px" }}>
                    |{" "}
                    {parseInt(
                      parseFloat(value?.label == "Стоимость")
                        ?.value?.replace(/\s+/g, "")
                        .replace(",", ""),
                    ) /
                      parseInt(
                        parseFloat(value?.label == "Общая площадь")
                          .value?.replace(/\s+/g, "")
                          .replace(",", ""),
                      )}{" "}
                    Р
                  </div>
                )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Flat;
