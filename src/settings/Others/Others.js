import React from "react";
import SelectOther from "../Filters/components/SelectOther";
import Range from "../Choices/components/Range";
import SelectCheckbox from "../Filters/components/SelectCheckbox";

const Others = (props) => {
  return (
    <div className="others">
      <SelectOther
        selected="Статус"
        types={props.filtersData.statuses}
        type={props.filtersData.status}
      />
      <SelectCheckbox
        selected="Количество комнат"
        types={props.filtersData.room_amounts}
        type={props.filtersData.room_amount_choosed}
      />
      <SelectCheckbox
        selected="Планировка"
        types={props.filtersData.layouts}
        // type={props.filtersData.layout_choosed}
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
