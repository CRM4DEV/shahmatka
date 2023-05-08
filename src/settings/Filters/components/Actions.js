import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";

const Actions = (props) => {
  const [select, setSelect] = useState(false);
  return (
    <div className="selectAction">
      <div
        className="selectAction-main flex a-center"
        onClick={() => {
          setSelect(!select);
        }}
      >
        <p>Действия</p>
        <FontAwesomeIcon
          icon={select ? faAngleUp : faAngleDown}
          className="downIcon"
        />
      </div>
      <div
        className={
          select ? "selectAction-options" : "selectAction-options d-none"
        }
      >
        {props.actions?.map((action) => (
          <div
            className="selectAction-option"
            id={action.target_id}
            key={action.target_id}
            onClick={() => {
              setSelect(false)
            }}
          >
            <p>{action.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Actions;
