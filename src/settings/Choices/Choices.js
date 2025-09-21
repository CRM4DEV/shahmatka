import React from "react";
import Choice from "./components/Choice";

const Choices = (props) => {
  return (
    <div className="choices">
      <Choice
        title="Выбор ЖК"
        post="districts"
        options={props?.objects?.districts}
        handleObject={props.handleDistrict}
      />
      <Choice
        title="Выбор ГП"
        post="bildings"
        options={props?.objects?.bildings}
        handleObject={props.handleBuilding}
      />
      <Choice
        title="Выбор подъезда"
        post="sections"
        options={props?.objects?.sections}
        handleObject={props.handleSection}
      />
    </div>
  );
};

export default Choices;
