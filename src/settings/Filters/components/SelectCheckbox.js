import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";

const SelectCheckbox = (props) => {
  const [select, setSelect] = useState(false);
  const [selectedId, setSelectedId] = useState([]);
  const [selectedValue, setSelectedValue] = useState("");

  const handleClick = (e) => {
    setSelectedValue(e);
    selectedId.push(e);
  };

  useEffect(() => {
    props.types?.map((type) =>
      type.value === props.type?.map((elem) => elem.value)
        ? setSelectedId([...selectedId, type.value])
        : null,
    );
  }, [props]);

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
        <p>
          {selectedId ? " :" : null} {selectedId.map((id) => `${id},`)}
        </p>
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
            className="selectAction-option flex a-center j-between"
            value={type.value}
          >
            <p>{type.label}</p>
            <input
              type="checkbox"
              onClick={() => {
                handleClick(type.value);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectCheckbox;
