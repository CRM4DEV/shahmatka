import React from "react";
import Choice from "./components/Choice";

const Choices = (props) => {
  return (
    <div className="choices">
      <Choice
        title="Выбор ЖК"
        post="districts"
        options={props?.districts}
        open={props.open}
        selectedId={props.selectedId}
        selected={props.selectedDistrict}
        onClick={props.handleJK}
        onClickHandleJK={props.onClickHandleJK}
      />
      <Choice
        title="Выбор ГП"
        post="objects"
        options={props?.objects}
        open={props.open}
        selectedId={props.selectedId}
        selected={props.selectedObject}
        onClick={props.handleGP}
        onClickHandleGP={props.onClickHandleGP}
      />
      <Choice
        title="Выбор подъезда"
        post="sections"
        options={props?.sections}
        open={props.open}
        selectedId={props.selectedId}
        selected={props.section}
        onClick={props.setSection}
        handleSection={props.handleSection}
      />
    </div>
  );
};

export default Choices;
