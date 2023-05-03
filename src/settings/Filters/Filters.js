import React, { useState } from "react";
import Actions from "./components/Actions";
import Filter from "./components/Filter";
import Kp from "./components/Kp";
import Select from "./components/Select";
import ShowLegend from "./components/ShowLegend";

const Filters = (props) => {
  const [actions, setActions] = useState([
    {
      id: "refresh",
      title: "Обновить",
    },
    {
      id: "download",
      title: "Выгрузить в Excel",
    },
    {
      id: "changePrice",
      title: "Установить скидки",
    },
    {
      id: "archive",
      title: "Убрать в архив",
    },
    {
      id: "adService",
      title: "Настроить выгрузку на рекламные сервисы",
    },
    {
      id: "formReport",
      title: "Сформировать отчет",
    },
    {
      id: "setСheckerboard",
      title: "Настроить шахматку",
    },
  ]);
  return (
    <div className="filters d-flex a-center">
      <Actions actions={actions} />
      <Select selected="Вид заявки" selectedId={props.selectedId} setSelectedId={props.setSelectedId} types={props.settingTypes} type={props.settingType} />
      <Filter onClikcOpen={props.onClikcOpen} />
      <ShowLegend onClickShowLegend={props.onClickShowLegend} />
      <Kp />
    </div>
  );
};

export default Filters;
