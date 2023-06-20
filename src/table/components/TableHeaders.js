import React from "react";

const TableHeaders = () => {
  const table = [
    "Секция",
    "Этаж",
    "Номер на этаже",
    "Номер / Наименование",
    "Статус",
    "К",
    "Цена, руб.",
    "Стоимость, руб.",
    "Вид",
    "Планировка",
    "Общая площадь, м2:",
    "Приведенная площадь, м2:",
    "Площадь кухни, м2:",
    "Общая пл.(БТИ), м2:",
    "Приведен. пл. (БТИ), м2:",
    "Площадь кухни (БТИ), м2:",
  ];
  return (
    <tr className="table_names flex a-center">
      {table?.map((header) => (
        <th className="table_name">{header}</th>
      ))}
    </tr>
  );
};

export default TableHeaders;
