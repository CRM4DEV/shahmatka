import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";

const Select = (props) => {
  const [select, setSelect] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");
  
  const handleClick = (e) => {
    setSelectedValue(e);
  };

  // // Handling type of view authomaticaly when props.type changes
  useEffect(() => {
    // props.types?.map((type) => type === props.type && handleClick(type));
    props.types?.map((type) => type === props.type && setSelectedValue(type));
  }, [props.type]);

  const handleType = (id) => {
    document.action_container = `{"type":"${id}"}`;
    document.getElementById('action_trigger_main').click();
    console.log(document.action_container)
    return document.action_container
  }

  return (
    <div
      className="selectAction selectAction2"
      onClick={() => {
        setSelect(!select);
      }}
    >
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
        <FontAwesomeIcon
          icon={select ? faAngleDown : faAngleUp}
          className="downIcon"
        />
      </div>
      <div
        className={
          select ? "selectAction-options" : "selectAction-options opacityHide"
        }
      >
        {props.types?.map((type) => (
          <div
            className="selectAction-option"
            value={type}
            onClick={() =>{
              props.handleType(type); 
              handleClick(type)
              handleType(type)
              console.log(2)
            }}
          >
            <p>{type}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Select;
