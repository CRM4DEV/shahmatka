import React from "react";
import Actions from "./components/Actions";
import Filter from "./components/Filter";
import Kp from "./components/Kp";
import Select from "./components/Select";
import ShowLegend from "./components/ShowLegend";

const Filters = (props) => {
  return (
    <div className="filters d-flex a-center">
      <Actions actions={props.actions} />
      <Select
        selected="Вид шахматки"
        selectedId={props.selectedId}
        onClick={props.onClick}
        types={props.settingTypes}
        type={props.settingType}
        onClickHandleType={props.onClickHandleType}
      />
      <Filter onClikcOpen={props.onClikcOpen} />
      <ShowLegend handleLegend={props.handleLegend} />
      <Kp />
    </div>
  );
};

export default Filters;
