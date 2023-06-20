import React from "react";
import SelectOther from "../Filters/components/SelectOther";
import Range from "../Choices/components/Range";

const Others = (props) => {
  return (
    <div className="others">
      <SelectOther
        selected="Статус"
        types={props.filtersData.statuses}
        type={props.filtersData.status}
      />
      <SelectOther
        selected="Количество комнат"
        types={props.filtersData.room_amounts}
        type={props.filtersData.room_amount_choosed}
      />
      <SelectOther
        selected="Планировка"
        types={props.filtersData.layouts}
        type={props.filtersData.layout_choosed}
      />
      <Range
        selected="Общая площадь"
        max={props.filtersData.total_area_max}
        min={props.filtersData.total_area_min}
      />
      <Range
        selected="Стоимость"
        max={props.filtersData.cost_max}
        min={props.filtersData.cost_min}
      />
    </div>
  );
};

export default Others;
