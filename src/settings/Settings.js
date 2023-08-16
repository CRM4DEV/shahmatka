import axios from "axios";
import React, { useState, useEffect } from "react";
import Choices from "./Choices/Choices";
import Filters from "./Filters/Filters";
import Legend from "./Legend/Legend";
import Others from "./Others/Others";

const Settings = (props) => {
  const token = "a69fc66c-05fe-4161-80fa-278c400f3160";
  const [openChoice, setOpenChoice] = useState(false);
  const [settingsData, setSettingsData] = useState([]);
  const [filtersData, setFiltersData] = useState([]);
  const [objectsData, setObjectsData] = useState([]);
  const [legendData, setLegendData] = useState([]);
  const [actionsData, setActionsData] = useState([]);

  const setOpen = () => {
    setOpenChoice(!openChoice);
  };

  useEffect(() => {
    const fetchData = async () => {
      // Setting url's in getApiUrls variable
      const getApiUrls = [
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/filters",
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/objects",
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/legend",
      ];

      // GET request for all url's in getApiUrls
      const getRequests = getApiUrls.map((url) =>
        axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      );

      // All the API requests are sent concurrently using Promise.all.
      // Once all the requests are resolved, the corresponding data is set using the response data from each request.
      // This approach will reduce the overall loading time by fetching data in parallel.
      try {
        const getResponses = await Promise.all(getRequests);
        const [settingsRes, filtersRes, objectsRes, legendRes] = getResponses;
        setSettingsData(settingsRes.data);
        setFiltersData(filtersRes.data);
        setObjectsData(objectsRes.data);
        setLegendData(legendRes.data);
        props.setShowTotal(settingsRes.data.show_total);
        props.setColoredBg(settingsRes.data.colored_background);
        props.setShowNames(settingsRes.data.setShowNames);
        props.hidePanel(settingsRes.data.show_card_names);
      } catch (error) {
        console.error(error);
      }

      // Post request for Actions(Действия)
      const postBody = {
        district: props.selectedDistrict,
        object: props.selectedObject,
        section: props.section,
      };

      const postApiUrl =
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/actions";

      try {
        const postResponse = await axios.post(postApiUrl, postBody, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        setActionsData(postResponse.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  // Post request for type changing
  const handleType = async (e) => {
    try {
      await axios.post(
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
        {
          type: e,
        },
        {
          headers: {
            Authorization: `${token}`,
          },
        },
      );
      setSettingsData({ ...settingsData, type: e });
      props.setSelectedId(e);
    } catch (error) {
      console.error(error);
    }
  };

  // Post request for handling legend
  const handleLegend = async () => {
    try {
      await axios.post(
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
        {
          legend: !settingsData.legend,
        },
        {
          headers: {
            Authorization: `${token}`,
          },
        },
      );
      setSettingsData({ ...settingsData, legend: !settingsData.legend });
    } catch (error) {
      console.error(error);
    }
  };

  const handleJK = async (e) => {
    try {
      await axios
        .get(
          `https://prog1.4dev.app/api/hs/restapi_v1/chess/objects?type=district&id=${e}`,
          {
            headers: {
              Authorization: `${token}`,
            },
          },
        )
        .then((res) => {
          setObjectsData({
            ...objectsData,
            districts: res.data.districts,
            objects: res.data.objects,
            sections: res.data.sections,
          });
          props.setSelectedDistrict(e);
        });
    } catch (error) {
      console.error(error);
    }
  };

  const handleGP = async (e) => {
    try {
      await axios
        .get(
          `https://prog1.4dev.app/api/hs/restapi_v1/chess/objects?type=object&id=${e}`,
          {
            headers: {
              Authorization: `${token}`,
            },
          },
        )
        .then((res) => {
          setObjectsData({ ...objectsData, objects: res.data.objects });
          props.setSelectedObject(e);
        });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSection = async (e) => {
    try {
      await axios
        .get(
          `https://prog1.4dev.app/api/hs/restapi_v1/chess/objects?type=section&id=${e}`,
          {
            headers: {
              Authorization: `${token}`,
            },
          },
        )
        .then((res) => {
          setObjectsData({ ...objectsData, sections: res.data.sections });
          props.setSection(e);
        });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="settings">
      <Filters
        selectedId={props.selectedId}
        onClick={handleType}
        onClickHandleType={props.handleType}
        handleLegend={handleLegend}
        onClikcOpen={setOpen}
        settingTypes={settingsData.types}
        settingType={settingsData.type}
        actions={actionsData}
      />
      <div className={openChoice ? "" : "d-none"}>
        <Choices
          postdata={props.postData}
          open={openChoice}
          {...objectsData}
          selectedId={props.selectedId}
          selectedDistrict={props.selectedDistrict}
          selectedObject={props.selectedObject}
          section={props.section}
          handleJK={handleJK}
          handleGP={handleGP}
          handleSection={handleSection}
          onClickHandleJK={props.onClickHandleJK}
          onClickHandleGP={props.onClickHandleGP}
          setSection={props.setSection}
        />
        <Others filtersData={filtersData} />
      </div>
      {settingsData.legend ? <Legend legendData={legendData} /> : null}
    </div>
  );
};

export default Settings;
