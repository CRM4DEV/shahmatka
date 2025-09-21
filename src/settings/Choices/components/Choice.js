import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";

const Choice = (props) => {
  // const [options, setOptions] = useState();
  const [select, setSelect] = useState(false);
  const [selectedId, setSelectedId] = useState();
  const [selectedValue, setSelectedValue] = useState();

  const handleClick = (e) => {
    // props.onClick(e.id);
    setSelectedId(e.id);
    setSelectedValue(e.name);
  };

  useEffect(() => {
    props.options?.find((option) => option?.selected && handleClick(option));
  }, [props.options]);

  // useEffect(() => {
  //   setOptions(props.options);
  //   props.options?.find((option) => option.selected && handleName(option));
  // }, [props.data.object]);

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
        <p>{props.title}</p>
        <p>
          {selectedValue ? " :" : null} {selectedValue}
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
        {props.options?.map((option) => (
          <div
            key={option.id}
            className="selectAction-option"
            id={option.id}
            onClick={() => {
              handleClick(option);
              setSelect(false);
              props.handleObject(option)
            }}
            value={option.name}
          >
            <p>{option.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Choice;
