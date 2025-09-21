import React from "react";
import SelectOther from "../Filters/components/SelectOther";
import Range from "../Choices/components/Range";
import SelectCheckbox from "../Filters/components/SelectCheckbox";

const Others = (props) => {
  return (
    <div className="others">
      <SelectOther
        selected="Статус"
        types={props?.filters?.statuses}
        type={props?.filters?.status}
        onClick={props.handleStatus}
      />
      <SelectCheckbox
        selected="Количество комнат"
        open={props.open}
        types={props?.filters?.room_amounts}
        type={props?.filters?.room_amount_choosed}
        onClick={props.handleRooms}
      />
      <SelectCheckbox
        selected="Планировка"
        open={props.open}
        types={props?.filters?.layouts}
        type={props?.filters?.layout_choosed}
        onClick={props.handlePlan}
      />
      <Range
        selected="Площадь:"
        max={props?.filters?.total_area_max}
        min={props?.filters?.total_area_min}
        setMin={props.setMinArea}
        setMax={props.setMaxArea}
      />
      <Range
        selected="Стоимость:"
        max={props?.filters?.cost_max}
        min={props?.filters?.cost_min}
        setMin={props.setMinCost}
        setMax={props.setMaxCost}
      />
    </div>
  );
};

export default Others;
