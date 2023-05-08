import axios from "axios";
import React, { useState, useEffect } from "react";
import "./App.css";
import Board from "./board/Board";
import Settings from "./settings/Settings";
import Table from "./table/Table";

function App() {
  const [data, setData] = useState([]);
  const [cards, setCards] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const token = "a69fc66c-05fe-4161-80fa-278c400f3160";

  useEffect(() => {
    const postData = {
      district: "a8e3c2c7-4917-11e8-8321-00155d000276",
      object: "c0306829-4919-11e8-8321-00155d000276",
      section: "c528c3c7-491b-11e8-8321-00155d000276",
      type: "Шахматка",
      price_type: "3a526162-6b1d-11e8-836c-1cb72cafa0f8",
      without_secondary: true,
      only_primary_without_secondary: true,
    };
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
    axios
      .post("https://prog1.4dev.app/api/hs/restapi_v1/chess/cards", postData, {
        headers,
      })
      .then((response) => {
        setData(response.data);
        setCards(response.data.cards);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="App">
      <Settings selectedId={selectedId} setSelectedId={setSelectedId} />
      {selectedId.toLowerCase() === "шахматка" ? (
        <Board
          max_floor={data.max_floor}
          min_floor={data.min_floor}
          max_on_floor={data.max_on_floor}
          cards={cards}
          column_names={data.column_names}
          coefficients={data.coefficients}
          total_coefficient={data.total_coefficient}
          total_base_cost={data.total_base_cost}
          totals={data.totals}
        />
      ) : selectedId.toLowerCase() === "список" ? (
        <Table
          max_floor={data.max_floor}
          min_floor={data.min_floor}
          max_on_floor={data.max_on_floor}
          cards={cards}
          column_names={data.column_names}
          coefficients={data.coefficients}
          total_coefficient={data.total_coefficient}
          total_base_cost={data.total_base_cost}
          totals={data.totals}
        />
      ) : null}
    </div>
  );
}

export default App;
