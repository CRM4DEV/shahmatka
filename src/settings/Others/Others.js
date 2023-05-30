import React from "react";
import SelectOther from "../Filters/components/SelectOther";
import Range from "../Choices/components/Range";

const Others = (props) => {
  console.log(props)
  return (
    <div className="others">
      <SelectOther selected="Статус" types={props.filtersData.statuses} type={props.status} />
      <SelectOther selected="Количество комнат" types={props.filtersData.room_amounts} type={props.room_amount_choosed} />
      <SelectOther selected="Планировка" types={props.filtersData.layouts} type={props.layout_choosed} />
      <Range selected="Общая площадь" max={props.total_area_max} min={props.total_area_min} />
      <Range selected="Стоимость" max={props.cost_max} min={props.cost_min} />
    </div>
  );
};

export default Others;
