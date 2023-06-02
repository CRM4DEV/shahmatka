import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

const Choice = (props) => {
  const [select, setSelect] = useState(false);
  const [selectedId, setSelectedId] = useState();
  const [selectedValue, setSelectedValue] = useState();

  const handleClick = (e) => {
    setSelectedValue(e.name);
    setSelectedId(e.id);
  };

  useEffect(() => {
    props.options?.map((option) =>
      option.selected == true ? setSelectedId(option.id) : null
    );

    props.options?.map((option) =>
      option.selected == true ? setSelectedValue(option.name) : null
    );

    props.title === "Выбор подъезда" &&
      props.options?.map((option) =>
        option.selected === true ? props.setSection(option.name) : null
      )

  }, [props]);


  console.log(props)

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
        {selectedValue ? (
          <FontAwesomeIcon
            icon={faTimes}
            className="downIcon"
            onClick={() => {
              setSelectedValue();
              setSelectedId("");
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
        {props.options?.map((option) => (
          <div
            key={option.id}
            className="selectAction-option"
            onClick={() => {
              handleClick(option);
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
