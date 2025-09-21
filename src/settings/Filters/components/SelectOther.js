import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";

const Select = (props) => {
  const [select, setSelect] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [selectedValue, setSelectedValue] = useState("");

  const handleClick = (e) => {
    props.onClick(e);
    setSelectedId(e.value);
    setSelectedValue(e.label);
  };

  useEffect(() => {
    props?.types?.map((type) =>
      type.value === props?.type ? handleClick(type) : null,
    );
  }, [props.type]);

  const handleSelect = (id) => {
    document.action_container = `{"${props.selected}": "${id}"}`;
    document.getElementById("action_trigger_main").click();
    console.log(document.action_container, "rrenka");
    return document.action_container;
  };

  return (
    <div className="selectAction selectAction2">
      <div
        id={selectedId}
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
        {selectedValue.length <= 5 ? (
          <p>
            {selectedId ? " :" : null} {selectedValue}
          </p>
        ) : (
          <p className="truncate">
            {selectedId ? " :" : null} {selectedValue.slice(0, 3)}...
          </p>
        )}

        <FontAwesomeIcon
          icon={select ? faAngleDown : faAngleUp}
          className="downIcon"
        />
      </div>
      <div
        className={
          select ? "selectAction-options" : "selectAction-options d-none"
        }
      >
        {props.types?.map((type) => (
          <div
            key={type.value}
            className="selectAction-option"
            onClick={() => {
              handleClick(type);
              setSelect(false);
              handleSelect(type?.value)
            }}
            value={type.value}
            id={type.value}
          >
            <p>{type.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Select;
