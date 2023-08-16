import axios from "axios";
import React, { useState, useEffect } from "react";
import "./App.css";
import Board from "./board/Board";
import Table from "./table/Table";
import Settings from "./settings/Settings";

function App() {
  const [showTotal, setShowTotal] = useState();
  const [showNames, setShowNames] = useState();
  const [coloredBg, setColoredBg] = useState();
  const [panel, hidePanel] = useState(false);
  // 1.State that holds whole data that I get from post request.
  const [data, setData] = useState([]);

  // 2. State where I use to put selected view type of Shahmatka
  const [selectedId, setSelectedId] = useState();
  const [selectedDistrict, setSelectedDistrict] = useState();
  const [selectedObject, setSelectedObject] = useState();
  const [section, setSection] = useState();

  // 3. Variable with token value for Authorization token
  const token = "a69fc66c-05fe-4161-80fa-278c400f3160";

  // 4. Data that I use as a body in POST request for getting the data
  const [postData, setPostData] = useState({
    district: selectedDistrict,
    object: selectedObject,
    section: section,
    type: selectedId,
    price_type: "3a526162-6b1d-11e8-836c-1cb72cafa0f8",
    without_secondary: true,
    only_primary_without_secondary: true,
  });

  // 5.Variable that holds the header in POST request for getting the data
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // Function that changes the type of view in postData
  const handleType = (e) => {
    setPostData({ ...postData, type: e });
  };

  const handleJk = (e) => {
    setPostData({ ...postData, district: e });
  };

  const handleGP = (e) => {
    setPostData({ ...postData, object: e });
  };

  const handleobjectSection = (e) => {
    setSection(e.name);
    setPostData({ ...postData, section: e });
  };

  const handleTitleNames = (e) => {
    axios.post(
      "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
      { show_card_names: !panel },
      {
        headers,
      },
    );
    hidePanel(!panel);
  };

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
  }, [selectedDistrict, selectedObject, section, postData]);

  console.log("postdata", postData);

  return (
    <div className="App">
      <Settings
        postData={postData}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
        selectedDistrict={selectedDistrict}
        setSelectedDistrict={setSelectedDistrict}
        selectedObject={selectedObject}
        setSelectedObject={setSelectedObject}
        section={section}
        setSection={handleobjectSection}
        setShowTotal={setShowTotal}
        setColoredBg={setColoredBg}
        setShowNames={setShowNames}
        hidePanel={hidePanel}
        handleType={handleType}
        onClickHandleJK={handleJk}
        onClickHandleGP={handleGP}
      />
      {selectedId === "" ? null : selectedId === "Список" ? (
        <Table objects={data.objects} coloredBg={coloredBg} />
      ) : (
        <Board
          section={section}
          selectedId={selectedId}
          showTotal={showTotal}
          coloredBg={coloredBg}
          showNames={showNames}
          panel={panel}
          handleTitleNames={handleTitleNames}
          {...data}
        />
      )}
    </div>
  );
}

export default App;
