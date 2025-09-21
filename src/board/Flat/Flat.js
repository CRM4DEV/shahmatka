import React, { useState, useEffect, useRef } from "react";

const Flat = (props) => {
  const [color, setColor] = useState();
  const [details, showDetails] = useState(false);
  const detailsRef = useRef(null);

  // Background color generator
  useEffect(() => {
    const r = parseInt(props.bar_color?.substring(1, 3), 16);
    const g = parseInt(props.bar_color?.substring(3, 5), 16);
    const b = parseInt(props.bar_color?.substring(5, 7), 16);

    // create RGBA string
    const rgba = `rgba(${r}, ${g}, ${b}, 0.30)`;
    setColor(rgba);
  }, [props]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (detailsRef.current && !detailsRef.current.contains(event.target)) {
        showDetails(false);
      }
    };

    if (details) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [details]);

  return props.selectedId === "Плитка" ? (
    <div
      className={
        // props?.currentStatus === props?.status &&
        // Number(props?.minArea) <= Number(props?.values?.[0]?.value) &&
        // Number(props?.maxArea) >= Number(props?.values?.[0]?.value) &&
        // Number(props?.minCost) <=
        //   parseFloat(props?.values?.[4]?.value.replace(/\s/g, "")) &&
        // Number(props?.maxCost) >=
        //   parseFloat(props?.values?.[4]?.value.replace(/\s/g, "")) &&
        // props?.rooms?.find(
        //   (room) => Number(room.value) === Number(props.room_amount),
        // )
        //   ? 
          "flat flex a-center j-center"
          // : "flat flex a-center j-center disabledFlat"
      }
      style={{
        background: props.coloredBg ? color : ``,
        minWidth: 60,
        height: 60,
        color: "#1B272F",
        fontWeight: 700,
        fontSize: 24,
        position: "relative",
      }}
      ref={detailsRef}
      onClick={(e) => {
        e.stopPropagation();
        showDetails(!details);
      }}
    >
      <p>{props.room_amount}</p>
      {details && (
        <div
          ref={detailsRef}
          className={
            // props?.currentStatus === props?.status &&
            // Number(props?.minArea) <= Number(props?.values?.[0]?.value) &&
            // Number(props?.maxArea) >= Number(props?.values?.[0]?.value) &&
            // Number(props?.minCost) <=
            //   parseFloat(props?.values?.[4]?.value.replace(/\s/g, "")) &&
            // Number(props?.maxCost) >=
            //   parseFloat(props?.values?.[4]?.value.replace(/\s/g, "")) &&
            // props?.rooms?.find(
            //   (room) => Number(room.value) === Number(props.room_amount),
            // )
              // ? 
              "flat a-center j-center"
              // : "flat flex a-center j-center disabledFlat"
          }
          id={props.id}
          style={{
            background: props.bar_color,
            position: "absolute",
            top: "50%",
            left: "50%",
            zIndex: 2,
          }}
          onClick={(e) => {
            e.stopPropagation();
            // props.onClick();
            // props.fetchData({ id: props.id });
            // props.fetchValues();
            props?.setShowDetails(true);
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
              <p className={`${props.number_bold ? "bold" : ""}`} style={{color: props?.inner_color}}>
                № {props.number}
              </p>
            </div>
          </div>
          <div className="flat-client d-flex j-center a-center">
            <p className={`${props.client_bold ? "bold" : ""}`}>
              {props.client ? props.client : "-"}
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
      className={
        // props?.currentStatus === props?.status &&
        // Number(props?.minArea) <= Number(props?.values?.[0]?.value) &&
        // Number(props?.maxArea) >= Number(props?.values?.[0]?.value) &&
        // Number(props?.minCost) <=
        //   parseFloat(props?.values?.[4]?.value.replace(/\s/g, "")) &&
        // Number(props?.maxCost) >=
        //   parseFloat(props?.values?.[4]?.value.replace(/\s/g, "")) &&
        // props?.rooms?.find(
        //   (room) => Number(room.value) === Number(props.room_amount),
        // )
        //   ? 
          "flat flex a-center j-center"
          // : "flat flex a-center j-center disabledFlat"
      }
      id={props.id}
      style={{ background: props.coloredBg ? color : `` }}
      onClick={() => {
        // props.onClick();
        props.setShowDetails(true)
      }}
    >
      <div
        className="flat_parent"
        id={props.id}
        onClick={(e) => {
          return props?.id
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
                : { backgroundColor: `${props.number_color}`, color: "#63707A" }
            }
          >
            <p className={`${props.number_bold ? "bold" : ""}`} style={{color: props?.inner_color}}>
              {props?.number?.toLowerCase().includes("офис")
                ? `${props?.number}`
                : !props.number
                ? ""
                : `№ ${props?.number}`}
            </p>
          </div>
        </div>
        <div className="flat-client d-flex j-center a-center">
          <p className={`${props.client_bold ? "bold" : ""}`}>
            {props.client ? props.client : "-"}
          </p>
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
