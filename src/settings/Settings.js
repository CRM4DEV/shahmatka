import axios from "axios";
import React, { useState, useEffect } from "react";
import Choices from "./Choices/Choices";
import Filters from "./Filters/Filters";
import Legend from "./Legend/Legend";
import Others from "./Others/Others";

const Settings = (props) => {
  const token = "a69fc66c-05fe-4161-80fa-278c400f3160"
  const [openChoice, setOpenChoice] = useState(false);
  const [settingsData, setSettingsData] = useState([]);
  const [filtersData, setFiltersData] = useState([]);
  const [objectsData, setObjectsData] = useState([]);
  const [legendData, setLegendData] = useState([]);
  const [legend, setLegend] = useState();

  const setOpen = () => {
    setOpenChoice(!openChoice);
  };

  const setShowLegend = () => {
    setLegend(!legend);
  };

  // Settings API
  useEffect(() => {
    const api = `https://prog1.4dev.app/api/hs/restapi_v1/chess/settings`
    axios.get(api, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      }
    })
      .then(res => {
        setSettingsData(res.data);
        setLegend(res.data.legend)
      })
  }, []);

  // Filters Api
  useEffect(() => {
    const api = `https://prog1.4dev.app/api/hs/restapi_v1/chess/filters`
    axios.get(api, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
      .then(res => {
        setFiltersData(res.data);
      })
  }, [openChoice]);

  // Objects Api
  useEffect(() => {
    const api = `https://prog1.4dev.app/api/hs/restapi_v1/chess/objects`
    axios.get(api, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
      .then(res => {
        setObjectsData(res.data);
      })
  }, []);

  // Legends Api
  useEffect(() => {
    const api = `https://prog1.4dev.app/api/hs/restapi_v1/chess/legend`
    axios.get(api, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
      .then(res => {
        setLegendData(res.data);
      })
  }, []);

  return (
    <div className="settings">
      <Filters
        selectedId={props.selectedId}
        setSelectedId={props.setSelectedId}
        onClikcOpen={setOpen}
        onClickShowLegend={setShowLegend}
        settingTypes={settingsData.types}
        settingType={settingsData.type}
      />
      <div className={openChoice ? "" : "d-none"}>
        <Choices open={openChoice} {...objectsData} />
        <Others filtersData={filtersData} />
      </div>
      {legend ? <Legend legendData={legendData} /> : null}
    </div>
  );
};

export default Settings;
