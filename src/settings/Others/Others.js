import React from "react";
import SelectOther from "../Filters/components/SelectOther";

const Others = (props) => {
  return (
    <div className="others">
      <SelectOther selected="Статус" types={props.filtersData.statuses} type={props.status} />
      <SelectOther selected="Количество комнат" types={props.filtersData.room_amounts} type={props.room_amount_choosed} />
      <SelectOther selected="Планировка" types={props.filtersData.layouts} type={props.layout_choosed} />
      <SelectOther selected="Общая площадь" types={props.filtersData.statuses} type={props.status} />
      <SelectOther selected="Стоимость" types={props.filtersData.statuses} type={props.status} />
    </div>
  );
};

export default Others;
