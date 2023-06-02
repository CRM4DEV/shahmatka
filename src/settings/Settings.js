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
  const [actionsData, setActionsData] = useState([]);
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

  // Actions Api
  useEffect(() => {
    const body = {
      district: "a8e3c2c7-4917-11e8-8321-00155d000276",
      object: "c0306829-4919-11e8-8321-00155d000276",
      section: "c528c3c7-491b-11e8-8321-00155d000276"
    };
    const api = `https://prog1.4dev.app/api/hs/restapi_v1/chess/actions`
    axios.post(api, body, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
      .then(res => {
        setActionsData(res.data);
      })
  }, []);

  // Post request for type changing
  const handleType = async (e) => {
    try {
      await axios.post('https://prog1.4dev.app/api/hs/restapi_v1/chess/settings', {
        type: e
      },
        {
          headers: {
            Authorization: `${token}`
          }
        });
      setSettingsData({ ...settingsData, type: e })
      props.setSelectedId(e)
    } catch (error) {
      // Handle the error
      console.error(error);
    }
  };

  return (
    <div className="settings">
      <Filters
        selectedId={props.selectedId}
        onClick={handleType}
        onClickHandleType={props.handleType}
        onClikcOpen={setOpen}
        onClickShowLegend={setShowLegend}
        settingTypes={settingsData.types}
        settingType={settingsData.type}
        actions={actionsData}
      />
      <div className={openChoice ? "" : "d-none"}>
        <Choices open={openChoice} {...objectsData} setSection={props.setSection} />
        <Others filtersData={filtersData} />
      </div>
      {legend ? <Legend legendData={legendData} /> : null}
    </div>
  );
};

export default Settings;
