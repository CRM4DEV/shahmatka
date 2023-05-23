import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

const Select = (props) => {
  console.log(props.type)
  const [select, setSelect] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");

  const handleClick = (e) => {
    setSelectedValue(e);
    props.onClick(e);
    props.onClickHandleType(e)
  };

  // Handling type of view authomaticaly when props.type changes
  useEffect(() => {
    props.types?.map((type) =>
      type === props.type ? handleClick(type) : null
    );
    props.types?.map((type) =>
      type === props.type ? setSelectedValue(type) : null
    );
  }, [props.type]);

  return (
    <div className="selectAction selectAction2">
      <div
        id={props.selectedId}
        className={
          selectedValue
            ? "selectAction-main flex a-center selected-bg"
            : "selectAction-main flex a-center"
        }
        onClick={() => {
          setSelect(!select);
        }}
      >
        <p>{props.selected}</p>
        <p>
          {selectedValue ? " :" : null} {selectedValue}
        </p>
        {selectedValue ? (
          <FontAwesomeIcon
            icon={faTimes}
            className="downIcon"
            onClick={() => {
              setSelectedValue();
              props.onClick("");
            }}
          />
        ) : (
          <FontAwesomeIcon
            icon={select ? faAngleUp : faAngleDown}
            className="downIcon"
          />
        )}
      </div>
      <div
        className={
          select && !selectedValue
            ? "selectAction-options"
            : "selectAction-options d-none"
        }
      >
        {props.types?.map((type) => (
          <div
            key={type}
            className="selectAction-option"
            onClick={() => handleClick(type)}
            value={type}
          >
            <p>{type}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Select;
