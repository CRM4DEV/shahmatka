import axios from "axios";
import React, { useState, useEffect } from "react";
import "./App.css";
import Board from "./board/Board";
import Table from "./table/Table";
import Settings from "./settings/Settings";

function App() {
  // 1.State that holds whole data that I get from post request.
  const [data, setData] = useState([]);

  // 2. State where I use to put selected view type of Shahmatka
  const [selectedId, setSelectedId] = useState();

  // 3. Variable with token value for Authorization token
  const token = "a69fc66c-05fe-4161-80fa-278c400f3160";

  // 4. Data that I use as a body in POST request for getting the data
  const [postData, setPostData] = useState({
    district: "a8e3c2c7-4917-11e8-8321-00155d000276",
    object: "c0306829-4919-11e8-8321-00155d000276",
    section: "c528c3c7-491b-11e8-8321-00155d000276",
    type: selectedId,
    price_type: "3a526162-6b1d-11e8-836c-1cb72cafa0f8",
    without_secondary: true,
    only_primary_without_secondary: true,
  })

  const [section, setSection] = useState()

  // 5.Variable that holds the header in POST request for getting the data
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // Function that changes the type of view in postData
  const handleType = (e) => {
    setPostData({ ...postData, type: e })
  }

  const handleobjectSection = (e) => {
    setSection(e)
  }

  // POST request for getting the data from the /cards link.
  useEffect(() => {
    axios
      .post("https://prog1.4dev.app/api/hs/restapi_v1/chess/cards", postData, {
        headers,
      })
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [postData]);

  console.log(section)

  return (
    <div className="App">
      <Settings postData={postData} selectedId={selectedId} setSelectedId={setSelectedId} setSection={handleobjectSection} handleType={handleType} />
      {selectedId === "Шахматка" || selectedId === "Плитка" || selectedId === "Плитка+" ? (
        <Board
          section={section}
          selectedId={selectedId}
          max_floor={data.max_floor}
          min_floor={data.min_floor}
          max_on_floor={data.max_on_floor}
          cards={data.cards}
          column_names={data.column_names}
          coefficients={data.coefficients}
          total_coefficient={data.total_coefficient}
          total_base_cost={data.total_base_cost}
          totals={data.totals}
        />
      ) : selectedId === "Список" ? (
        <Table
          objects={data.objects}
        />
      ) : null}
    </div>
  );
}

export default App;
