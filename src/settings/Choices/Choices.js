import React from "react";
import Choice from "./components/Choice";

const Choices = (props) => {
  return (
    <div className="choices">
      <Choice
        title="Выбор ЖК"
        options={props?.districts}
        open={props.open}
      />
      <Choice
        title="Выбор ГП"
        options={props?.objects}
        open={props.open}
      />
      <Choice
        setSection={props.setSection}
        title="Выбор подъезда"
        options={props?.sections}
        open={props.open}
      />
    </div>
  );
};

export default Choices;
